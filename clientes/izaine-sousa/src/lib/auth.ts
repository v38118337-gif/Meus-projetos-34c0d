import { supabase } from './supabase'
import { erroAmigavel } from './seguranca'

// A autorização é confirmada no banco e continua protegida pelas políticas RLS.
export async function validarSessaoAdmin(): Promise<boolean> {
  try {
    const { data: sessao, error: erroSessao } = await supabase.auth.getSession()
    if (erroSessao || !sessao.session?.user) return false

    const { data, error } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', sessao.session.user.id)
      .maybeSingle()

    return !error && Boolean(data)
  } catch {
    return false
  }
}

export async function signIn(email: string, senha: string): Promise<string | null> {
  try {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: senha,
    })
    if (error) return 'E-mail ou senha incorretos.'

    if (!(await validarSessaoAdmin())) {
      await supabase.auth.signOut()
      return 'Esta conta não tem acesso de administração.'
    }
    return null
  } catch (e) {
    return erroAmigavel(e)
  }
}

export async function signOut(): Promise<void> {
  try {
    await supabase.auth.signOut()
  } catch {
    // A sessão pode já ter sido encerrada.
  }
}
