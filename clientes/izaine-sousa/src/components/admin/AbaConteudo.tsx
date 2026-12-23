import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { DIAS_SEMANA, type Configuracoes, type HorarioFuncionamento } from '../../lib/types'

interface Props {
  config: Configuracoes
  horarios: HorarioFuncionamento[]
  onRecarregar: () => Promise<void>
}

const CAMPOS_TEXTO: { chave: string; rotulo: string; linhas: number }[] = [
  { chave: 'slogan', rotulo: 'Título principal da página inicial', linhas: 2 },
  { chave: 'hero_descricao', rotulo: 'Descrição da página inicial', linhas: 3 },
  { chave: 'sobre_titulo', rotulo: 'Título da seção Sobre', linhas: 2 },
  { chave: 'sobre_texto', rotulo: 'Primeiro texto sobre a profissional', linhas: 4 },
  { chave: 'sobre_texto_2', rotulo: 'Segundo texto sobre a profissional', linhas: 4 },
  { chave: 'sobre_destaque', rotulo: 'Frase em destaque da seção Sobre', linhas: 3 },
  { chave: 'servicos_titulo', rotulo: 'Título da seção Serviços', linhas: 2 },
  { chave: 'servicos_descricao', rotulo: 'Descrição da seção Serviços', linhas: 3 },
  { chave: 'galeria_titulo', rotulo: 'Título da seção Galeria', linhas: 2 },
  { chave: 'galeria_descricao', rotulo: 'Descrição da seção Galeria', linhas: 3 },
  { chave: 'depoimentos_titulo', rotulo: 'Título da seção Depoimentos', linhas: 2 },
  { chave: 'regras_titulo', rotulo: 'Título da seção Regras', linhas: 2 },
  { chave: 'regras_descricao', rotulo: 'Descrição da seção Regras', linhas: 3 },
  { chave: 'contato_titulo', rotulo: 'Título da seção Contato', linhas: 2 },
  { chave: 'agendamento_titulo', rotulo: 'Título da seção Agendamento', linhas: 2 },
  { chave: 'agendamento_descricao', rotulo: 'Descrição do Agendamento', linhas: 3 },
]

export default function AbaConteudo({ config, horarios, onRecarregar }: Props) {
  const [erro, setErro] = useState<string | null>(null)
  const [salvo, setSalvo] = useState(false)
  const [salvando, setSalvando] = useState(false)
  const [whats, setWhats] = useState(config.whatsapp?.numero ?? '')
  const [instagram, setInstagram] = useState(config.instagram ?? '')
  const [endereco, setEndereco] = useState(
    config.endereco
      ? `${config.endereco.rua}|${config.endereco.bairro}|${config.endereco.cidade}|${config.endereco.cep}`
      : '|||'
  )
  const [regrasTexto, setRegrasTexto] = useState(
    (config.regras_atendimento ?? []).join('\n')
  )
  const [pagamentosTexto, setPagamentosTexto] = useState(
    (config.pagamentos ?? ['PIX', 'Cartão de crédito (há taxa da maquininha)', 'Cartão de débito (há taxa da maquininha)']).join('\n')
  )
  const [textos, setTextos] = useState<Record<string, string>>(() => {
    const iniciais: Record<string, string> = {}
    for (const campo of CAMPOS_TEXTO) {
      const valor = config[campo.chave]
      iniciais[campo.chave] = typeof valor === 'string' ? valor : ''
    }
    return iniciais
  })
  const [novoDepoimento, setNovoDepoimento] = useState({ autor: '', texto: '', nota: 5 })
  const [novaFotoUrl, setNovaFotoUrl] = useState('')

  useEffect(() => {
    setWhats(config.whatsapp?.numero ?? '')
    setInstagram(config.instagram ?? '')
    setEndereco(
      config.endereco
        ? `${config.endereco.rua}|${config.endereco.bairro}|${config.endereco.cidade}|${config.endereco.cep}`
        : '|||'
    )
    setRegrasTexto((config.regras_atendimento ?? []).join('\n'))
    setPagamentosTexto(
      (config.pagamentos ?? ['PIX', 'Cartão de crédito (há taxa da maquininha)', 'Cartão de débito (há taxa da maquininha)']).join('\n')
    )
    const atualizados: Record<string, string> = {}
    for (const campo of CAMPOS_TEXTO) {
      const valor = config[campo.chave]
      atualizados[campo.chave] = typeof valor === 'string' ? valor : ''
    }
    setTextos(atualizados)
  }, [config])

  async function salvarTudo() {
    if (salvando) return
    setSalvando(true)
    setSalvo(false)
    setErro(null)

    const [rua, bairro, cidade, cep] = endereco.split('|')
    const configuracoes: { chave: string; valor: unknown }[] = [
      { chave: 'whatsapp', valor: { numero: whats.replace(/\D/g, ''), pendente_confirmacao: true } },
      { chave: 'instagram', valor: instagram.trim() },
      { chave: 'endereco', valor: { rua: rua?.trim() ?? '', bairro: bairro?.trim() ?? '', cidade: cidade?.trim() ?? '', cep: cep?.trim() ?? '' } },
      { chave: 'regras_atendimento', valor: regrasTexto.split('\n').map((r) => r.trim()).filter(Boolean) },
      { chave: 'pagamentos', valor: pagamentosTexto.split('\n').map((p) => p.trim()).filter(Boolean) },
      ...Object.entries(textos).map(([chave, valor]) => ({ chave, valor: valor.trim() })),
    ]

    try {
      const resultados = await Promise.all(
        configuracoes.map(({ chave, valor }) =>
          supabase.from('configuracoes').upsert({ chave, valor })
        )
      )
      const falha = resultados.find((resultado) => resultado.error)
      if (falha?.error) {
        setErro('Não foi possível salvar todas as alterações: ' + falha.error.message)
        return
      }
      await onRecarregar()
      setSalvo(true)
    } catch {
      setErro('Não foi possível salvar. Verifique sua conexão e tente novamente.')
    } finally {
      setSalvando(false)
    }
  }

  async function salvarHorario(dia: number, campo: 'aberto' | 'hora_inicio' | 'hora_fim', valor: string | boolean) {
    const atual = horarios.find((h) => h.dia_semana === dia)
    if (!atual) return
    const { error } = await supabase
      .from('horarios_funcionamento')
      .update({ [campo]: valor })
      .eq('dia_semana', dia)
    if (error) setErro('Erro ao salvar horário: ' + error.message)
    else await onRecarregar()
  }

  async function adicionarDepoimento(e: React.FormEvent) {
    e.preventDefault()
    const { error } = await supabase.from('depoimentos').insert({
      autor: novoDepoimento.autor.trim(),
      texto: novoDepoimento.texto.trim(),
      nota: novoDepoimento.nota,
      aprovado: true,
      ordem: Date.now(),
    })
    if (error) {
      setErro('Erro ao adicionar depoimento: ' + error.message)
      return
    }
    setNovoDepoimento({ autor: '', texto: '', nota: 5 })
    setSalvo(true)
    await onRecarregar()
  }

  async function adicionarFoto(e: React.FormEvent) {
    e.preventDefault()
    const { error } = await supabase.from('galeria').insert({
      url: novaFotoUrl.trim(),
      ordem: Date.now(),
      ativo: true,
    })
    if (error) {
      setErro('Erro ao adicionar foto: ' + error.message)
      return
    }
    setNovaFotoUrl('')
    setSalvo(true)
    await onRecarregar()
  }

  return (
    <section>
      <h2 className="painel-titulo">Conteúdo e textos do site</h2>
      {erro && <p className="alerta alerta-erro">{erro}</p>}
      {salvo && <p className="alerta alerta-sucesso">Alterações salvas com sucesso.</p>}

      <div className="conteudo-grid">
        <div className="conteudo-bloco">
          <h3>Textos das páginas</h3>
          <p className="conteudo-ajuda">
            Edite os títulos e descrições exibidos no site. Deixe um campo vazio
            para manter o texto original.
          </p>
          {CAMPOS_TEXTO.map((campo) => (
            <div className="form-field" key={campo.chave}>
              <label htmlFor={`texto-${campo.chave}`}>{campo.rotulo}</label>
              <textarea
                id={`texto-${campo.chave}`}
                value={textos[campo.chave] ?? ''}
                onChange={(e) =>
                  setTextos((atuais) => ({ ...atuais, [campo.chave]: e.target.value }))
                }
                rows={campo.linhas}
              />
            </div>
          ))}

          <h3 className="conteudo-secao">Contato e endereço</h3>
          <div className="form-field">
            <label>WhatsApp (somente números, com DDD)</label>
            <input value={whats} onChange={(e) => setWhats(e.target.value)} inputMode="tel" />
          </div>
          <div className="form-field">
            <label>Instagram</label>
            <input value={instagram} onChange={(e) => setInstagram(e.target.value)} />
          </div>
          <div className="form-field">
            <label>Endereço (rua | bairro | cidade | CEP)</label>
            <input value={endereco} onChange={(e) => setEndereco(e.target.value)} />
          </div>
          <div className="form-field">
            <label>Regras de atendimento (uma por linha)</label>
            <textarea value={regrasTexto} onChange={(e) => setRegrasTexto(e.target.value)} rows={8} />
          </div>
          <div className="form-field">
            <label>Formas de pagamento (uma por linha)</label>
            <textarea value={pagamentosTexto} onChange={(e) => setPagamentosTexto(e.target.value)} rows={4} />
          </div>
          <button className="btn btn-primary" onClick={salvarTudo} disabled={salvando}>
            {salvando ? 'Salvando…' : 'Salvar todas as alterações'}
          </button>
        </div>

        <div className="conteudo-bloco">
          <h3>Horários de funcionamento</h3>
          {horarios.map((h) => (
            <div key={h.dia_semana} className="horario-admin-linha">
              <strong>{DIAS_SEMANA[h.dia_semana]}</strong>
              <label>
                <input
                  type="checkbox"
                  checked={h.aberto}
                  onChange={(e) => salvarHorario(h.dia_semana, 'aberto', e.target.checked)}
                />
                Aberto
              </label>
              {h.aberto && (
                <>
                  <input
                    type="time"
                    value={h.hora_inicio}
                    onChange={(e) => salvarHorario(h.dia_semana, 'hora_inicio', e.target.value)}
                  />
                  <input
                    type="time"
                    value={h.hora_fim}
                    onChange={(e) => salvarHorario(h.dia_semana, 'hora_fim', e.target.value)}
                  />
                </>
              )}
            </div>
          ))}

          <h3 className="conteudo-secao">Novo depoimento</h3>
          <form onSubmit={adicionarDepoimento} className="form-inline">
            <input
              placeholder="Nome da cliente"
              value={novoDepoimento.autor}
              onChange={(e) => setNovoDepoimento({ ...novoDepoimento, autor: e.target.value })}
              required
            />
            <textarea
              placeholder="Texto do depoimento"
              value={novoDepoimento.texto}
              onChange={(e) => setNovoDepoimento({ ...novoDepoimento, texto: e.target.value })}
              required
            />
            <select
              value={novoDepoimento.nota}
              onChange={(e) => setNovoDepoimento({ ...novoDepoimento, nota: Number(e.target.value) })}
            >
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} estrelas</option>)}
            </select>
            <button type="submit" className="btn btn-primary btn-pequeno">Adicionar</button>
          </form>

          <h3 className="conteudo-secao">Nova foto da galeria (URL)</h3>
          <form onSubmit={adicionarFoto} className="form-inline">
            <input
              placeholder="https://…"
              value={novaFotoUrl}
              onChange={(e) => setNovaFotoUrl(e.target.value)}
              type="url"
              required
            />
            <button type="submit" className="btn btn-primary btn-pequeno">Adicionar</button>
          </form>
        </div>
      </div>
    </section>
  )
}
