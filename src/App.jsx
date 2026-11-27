import { useProfile } from './hooks/useProfile.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import LoadingState from './components/LoadingState.jsx'
import ErrorState from './components/ErrorState.jsx'

function crearEnlaceWhatsApp({ number, message }) {
  const numero = String(number).replace(/\D/g, '')
  return `https://wa.me/${numero}?text=${encodeURIComponent(message ?? '')}`
}

export default function App() {
  const { status, data, error, retry } = useProfile()

  if (status === 'loading') return <LoadingState />
  if (status === 'error') return <ErrorState message={error} onRetry={retry} />

  const whatsappUrl = crearEnlaceWhatsApp(data.whatsapp)

  return (
    <div className="flex min-h-svh flex-col">
      <Header brand={data.brand} linkedinUrl={data.linkedinUrl} whatsappUrl={whatsappUrl} />
      <Hero profile={data} whatsappUrl={whatsappUrl} />
    </div>
  )
}
