import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface Quiz {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  passing_score: number;
  time_limit_minutes: number | null;
  max_attempts: number;
  is_required_for_certification: boolean;
  order_index: number;
}

export interface QuizQuestion {
  id: string;
  quiz_id: string;
  question_text: string;
  question_type: string;
  options: string[];
  points: number;
  order_index: number;
}

// Returned by the server only after an attempt has been submitted and graded.
export interface QuizReviewItem {
  id: string;
  correct_answer: string;
  explanation: string | null;
}

export interface QuizAttempt {
  id: string;
  user_id: string;
  quiz_id: string;
  score: number;
  total_questions: number;
  answers: Record<string, string>;
  passed: boolean;
  time_taken_seconds: number | null;
  attempt_number: number;
  completed_at: string;
  review?: QuizReviewItem[];
}

export function useCourseQuizzes(courseId: string) {
  return useQuery({
    queryKey: ['course-quizzes', courseId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('course_quizzes')
        .select('*')
        .eq('course_id', courseId)
        .order('order_index');

      if (error) throw error;
      return data as Quiz[];
    },
    enabled: !!courseId,
  });
}

export function useQuizQuestions(quizId: string) {
  return useQuery({
    queryKey: ['quiz-questions', quizId],
    queryFn: async () => {
      // Questions come from the server without the correct answer or the explanation.
      const { data, error } = await supabase.rpc('get_quiz_questions', { _quiz_id: quizId });

      if (error) throw error;
      return (data ?? []) as unknown as QuizQuestion[];
    },
    enabled: !!quizId,
  });
}

export function useUserQuizAttempts(userId: string, quizId: string) {
  return useQuery({
    queryKey: ['user-quiz-attempts', userId, quizId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('user_quiz_attempts')
        .select('*')
        .eq('user_id', userId)
        .eq('quiz_id', quizId)
        .order('completed_at', { ascending: false });

      if (error) throw error;
      return data as QuizAttempt[];
    },
    enabled: !!userId && !!quizId,
  });
}

export function useSubmitQuizAttempt() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      quizId,
      answers,
      timeStarted,
    }: {
      userId: string;
      quizId: string;
      answers: Record<string, string>;
      timeStarted: number;
    }) => {
      const timeTaken = Math.round((Date.now() - timeStarted) / 1000);

      // The server checks the answers, works out the score and records the attempt.
      const { data, error } = await supabase.rpc('submit_quiz_attempt', {
        _quiz_id: quizId,
        _answers: answers,
        _time_taken_seconds: timeTaken,
      });

      if (error) throw error;
      const result = data as unknown as { attempt: QuizAttempt; review: QuizReviewItem[] };
      return { ...result.attempt, review: result.review } as QuizAttempt;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['user-quiz-attempts', variables.userId, variables.quizId],
      });
      queryClient.invalidateQueries({
        queryKey: ['user-course-progress', variables.userId],
      });
    },
  });
}
