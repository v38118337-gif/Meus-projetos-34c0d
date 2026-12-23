import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { erroAmigavel } from './seguranca'
import type { Configuracoes, HorarioFuncionamento, Servico } from './types'

export function useServicos() {
  const [servicos, setServicos] = useState<Servico[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    let ativo = true
    async function carregar() {
      try {
        const { data, error } = await supabase
          .from('servicos')
          .select('*')
          .eq('ativo', true)
          .order('ordem')
        if (!ativo) return
        if (error) setErro('Não foi possível carregar os serviços.')
        else setServicos((data ?? []) as Servico[])
      } catch (e) {
        if (ativo) setErro(erroAmigavel(e))
      } finally {
        if (ativo) setCarregando(false)
      }
    }
    void carregar()
    return () => { ativo = false }
  }, [])

  return { servicos, carregando, erro }
}

export function useConfiguracoes() {
  const [config, setConfig] = useState<Configuracoes>({})
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    let ativo = true
    async function carregar() {
      try {
        const { data, error } = await supabase
          .from('configuracoes')
          .select('chave, valor')
        if (!ativo) return
        if (!error && data) {
          const obj: Configuracoes = {}
          for (const linha of data) obj[linha.chave] = linha.valor
          setConfig(obj)
        }
      } catch {
        // O site mantém os textos padrão quando o Supabase está indisponível.
      } finally {
        if (ativo) setCarregando(false)
      }
    }
    void carregar()
    return () => { ativo = false }
  }, [])

  return { config, carregando }
}

export function useHorarios() {
  const [horarios, setHorarios] = useState<HorarioFuncionamento[]>([])

  useEffect(() => {
    let ativo = true
    async function carregar() {
      try {
        const { data } = await supabase
          .from('horarios_funcionamento')
          .select('*')
          .order('dia_semana')
        if (ativo && data) setHorarios(data as HorarioFuncionamento[])
      } catch {
        // Sem conexão: a seção permanece com a lista vazia.
      }
    }
    void carregar()
    return () => { ativo = false }
  }, [])

  return { horarios }
}
