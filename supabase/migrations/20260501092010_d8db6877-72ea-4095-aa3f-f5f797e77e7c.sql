alter policy "Admins view all profiles" on public.profiles
  using (private.has_role(auth.uid(), 'admin'::public.app_role));

alter policy "Admins see all roles" on public.user_roles
  using (private.has_role(auth.uid(), 'admin'::public.app_role));

alter policy "Admins manage roles" on public.user_roles
  using (private.has_role(auth.uid(), 'admin'::public.app_role))
  with check (private.has_role(auth.uid(), 'admin'::public.app_role));

alter policy "Admins view all logs" on public.prediction_logs
  using (private.has_role(auth.uid(), 'admin'::public.app_role));
