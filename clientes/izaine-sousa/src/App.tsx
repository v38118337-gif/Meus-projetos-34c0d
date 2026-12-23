import { useEffect, useState } from 'react'
import { signOut, validarSessaoAdmin } from './lib/auth'
import { useConfiguracoes } from './lib/hooks'
import Header from './components/Header'
import Hero from './components/Hero'
import Sobre from './components/Sobre'
import Servicos from './components/Servicos'
import Galeria from './components/Galeria'
import Regras from './components/Regras'
import Depoimentos from './components/Depoimentos'
import Localizacao from './components/Localizacao'
import Agendamento from './components/Agendamento'
import Footer from './components/Footer'
import AdminLogin from './components/admin/AdminLogin'
import Painel from './components/admin/Painel'

export default function App() {
  const [telaAdmin, setTelaAdmin] = useState(false)
  const [sessaoAdmin, setSessaoAdmin] = useState(false)
  const { config } = useConfiguracoes()

  useEffect(() => {
    let ativo = true
    validarSessaoAdmin().then((valida) => {
      if (ativo) setSessaoAdmin(valida)
    })
    return () => {
      ativo = false
    }
  }, [])

  if (telaAdmin && sessaoAdmin) {
    return (
      <Painel
        onSair={() => {
          void signOut().finally(() => {
            setSessaoAdmin(false)
            setTelaAdmin(false)
          })
        }}
      />
    )
  }

  return (
    <>
      <Header
        onAreaAdmin={() => setTelaAdmin(true)}
        whatsapp={config.whatsapp?.numero}
      />
      <main>
        <Hero slogan={config.slogan} descricao={config.hero_descricao} />
        <Sobre config={config} />
        <Servicos config={config} />
        <Galeria config={config} />
        <Regras regras={config.regras_atendimento} config={config} />
        <Depoimentos config={config} />
        <Localizacao config={config} />
        <Agendamento config={config} />
      </main>
      <Footer config={config} />
      {telaAdmin && !sessaoAdmin && (
        <AdminLogin
          onFechar={() => setTelaAdmin(false)}
          onEntrou={() => {
            setSessaoAdmin(true)
          }}
        />
      )}
    </>
  )
}
