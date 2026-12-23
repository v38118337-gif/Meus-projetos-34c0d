export type Categoria = 'cilios' | 'sobrancelhas' | 'outros'
export type TipoAgendamento = 'aplicacao' | 'manutencao'
export type StatusAgendamento =
  | 'pendente'
  | 'confirmado'
  | 'cancelado'
  | 'concluido'
  | 'nao_compareceu'

export interface Servico {
  id: string
  categoria: Categoria
  nome: string
  descricao: string | null
  preco_aplicacao: number
  preco_manutencao: number | null
  duracao_aplicacao_min: number
  duracao_manutencao_min: number | null
  permite_manutencao: boolean
  ativo: boolean
  ordem: number
}

export interface HorarioFuncionamento {
  dia_semana: number
  aberto: boolean
  hora_inicio: string
  hora_fim: string
}

export interface Configuracoes {
  nome_estudio?: string
  slogan?: string
  hero_descricao?: string
  sobre_titulo?: string
  sobre_texto?: string
  sobre_texto_2?: string
  sobre_destaque?: string
  servicos_titulo?: string
  servicos_descricao?: string
  galeria_titulo?: string
  galeria_descricao?: string
  depoimentos_titulo?: string
  regras_titulo?: string
  regras_descricao?: string
  contato_titulo?: string
  agendamento_titulo?: string
  agendamento_descricao?: string
  endereco?: { rua: string; bairro: string; cidade: string; cep: string }
  instagram?: string
  whatsapp?: { numero: string; pendente_confirmacao: boolean }
  regras_atendimento?: string[]
  pagamentos?: string[]
  [chave: string]: unknown
}

export interface SlotInfo {
  livres: string[]
  aberto: boolean
  bloqueado?: boolean
}

export interface AgendamentoResultado {
  id: string
  inicia_em: string
  termina_em: string
  duracao_min: number
  preco_centavos: number
  status: string
}

export interface AgendamentoAdmin extends AgendamentoResultado {
  servico_id: string
  tipo: TipoAgendamento
  cliente_nome: string
  cliente_whatsapp: string
  observacoes: string | null
  servicos?: { nome: string }
}

export function formatarPreco(centavos: number): string {
  return (centavos / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

export const DIAS_SEMANA = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
]

export const DIAS_ABREV = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
