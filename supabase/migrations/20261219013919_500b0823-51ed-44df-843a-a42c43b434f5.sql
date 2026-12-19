DROP POLICY "Anyone can view discussions" ON public.course_discussions;
CREATE POLICY "Signed-in members can view discussions" ON public.course_discussions
  FOR SELECT TO authenticated USING (true);

DROP POLICY "Anyone can view replies" ON public.discussion_replies;
CREATE POLICY "Signed-in members can view replies" ON public.discussion_replies
  FOR SELECT TO authenticated USING (true);