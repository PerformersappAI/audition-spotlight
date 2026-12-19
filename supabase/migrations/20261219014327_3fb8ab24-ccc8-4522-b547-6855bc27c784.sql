-- Members can no longer read quiz_questions directly; admins still can.
DROP POLICY "Authenticated users can view questions" ON public.quiz_questions;
CREATE POLICY "Admins can view questions" ON public.quiz_questions
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

-- Questions for a signed-in member, without the answer or the explanation.
CREATE FUNCTION public.get_quiz_questions(_quiz_id uuid)
RETURNS TABLE (id uuid, quiz_id uuid, question_text text, question_type text, options jsonb, points integer, order_index integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT q.id, q.quiz_id, q.question_text, q.question_type, q.options, q.points, q.order_index
  FROM public.quiz_questions q
  WHERE q.quiz_id = _quiz_id AND auth.uid() IS NOT NULL
  ORDER BY q.order_index, q.created_at;
$$;

-- Grades a member's answers, records the attempt, and only then returns the answers for review.
CREATE FUNCTION public.submit_quiz_attempt(_quiz_id uuid, _answers jsonb, _time_taken_seconds integer)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _passing integer;
  _total integer;
  _correct integer;
  _score integer;
  _attempt_number integer;
  _attempt public.user_quiz_attempts;
  _review jsonb;
BEGIN
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;
  IF _answers IS NULL OR jsonb_typeof(_answers) <> 'object' THEN
    _answers := '{}'::jsonb;
  END IF;

  SELECT cq.passing_score INTO _passing FROM public.course_quizzes cq WHERE cq.id = _quiz_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Quiz not found';
  END IF;

  SELECT count(*), count(*) FILTER (WHERE _answers ->> (q.id::text) = q.correct_answer)
    INTO _total, _correct
  FROM public.quiz_questions q WHERE q.quiz_id = _quiz_id;
  IF _total = 0 THEN
    RAISE EXCEPTION 'This quiz has no questions';
  END IF;

  _score := round(_correct::numeric * 100 / _total);

  SELECT coalesce(max(a.attempt_number), 0) + 1 INTO _attempt_number
  FROM public.user_quiz_attempts a WHERE a.user_id = _uid AND a.quiz_id = _quiz_id;

  INSERT INTO public.user_quiz_attempts
    (user_id, quiz_id, score, total_questions, answers, passed, time_taken_seconds, attempt_number)
  VALUES
    (_uid, _quiz_id, _score, _total, _answers,
     _score >= coalesce(nullif(_passing, 0), 70),
     greatest(coalesce(_time_taken_seconds, 0), 0), _attempt_number)
  RETURNING * INTO _attempt;

  SELECT coalesce(jsonb_agg(jsonb_build_object(
           'id', q.id, 'correct_answer', q.correct_answer, 'explanation', q.explanation)), '[]'::jsonb)
    INTO _review
  FROM public.quiz_questions q WHERE q.quiz_id = _quiz_id;

  RETURN jsonb_build_object('attempt', to_jsonb(_attempt), 'review', _review);
END;
$$;

REVOKE ALL ON FUNCTION public.get_quiz_questions(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.submit_quiz_attempt(uuid, jsonb, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_quiz_questions(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_quiz_attempt(uuid, jsonb, integer) TO authenticated;