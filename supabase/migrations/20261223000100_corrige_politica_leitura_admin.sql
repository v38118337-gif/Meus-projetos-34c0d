-- Corrige a leitura de admin_users sem recursão de RLS.
-- Esta migration deve ser aplicada ao projeto Supabase somente após conferir
-- se as políticas atuais do ambiente correspondem à migration inicial.

CREATE OR REPLACE FUNCTION public.eh_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
  );
$$;

REVOKE ALL ON FUNCTION public.eh_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.eh_admin() TO authenticated;

DROP POLICY IF EXISTS "Admin le admin_users" ON public.admin_users;

CREATE POLICY "Usuario le proprio vinculo admin"
ON public.admin_users
FOR SELECT
TO authenticated
USING (user_id = auth.uid());
