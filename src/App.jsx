import { useState } from 'react'
import Button from './components/Button.jsx'
import Badge from './components/Badge.jsx'
import Input from './components/Input.jsx'
import Card from './components/Card.jsx'
import Alert from './components/Alert.jsx'

export default function App() {
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
      <header className="mb-10">
        <Badge variant="primary">Biblioteca UI · React + Tailwind</Badge>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Design System</h1>
        <p className="mt-2 max-w-2xl text-slate-600">Componentes reutilizáveis, estilos consistentes e variações controladas por props.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Button" description="Botões com variantes e tamanhos configuráveis.">
          <div className="flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="success" size="sm">Success</Button>
          </div>
        </Card>

        <Card title="Badge" description="Etiquetas pequenas para indicar status ou categoria.">
          <div className="flex flex-wrap gap-2">
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge>Neutral</Badge>
          </div>
        </Card>

        <Card title="Input" description="Campo de formulário com label e estado de erro opcional.">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input id="name" label="Seu nome" placeholder="Digite seu nome" value={name} onChange={(e) => { setName(e.target.value); setSubmitted(false) }} required />
            <Button type="submit" disabled={!name.trim()}>Enviar</Button>
            {submitted && <p className="text-sm font-medium text-emerald-700">Olá, {name}! Formulário enviado.</p>}
          </form>
        </Card>

        <Card title="Alert" description="Mensagens com cores dinâmicas pela prop variant.">
          <div className="space-y-3">
            <Alert variant="success" title="Sucesso">Sua operação foi concluída.</Alert>
            <Alert variant="error" title="Erro">Não foi possível concluir a operação.</Alert>
            <Alert variant="warning" title="Atenção">Confira os dados antes de continuar.</Alert>
          </div>
        </Card>
      </div>

      <footer className="mt-10 border-t border-slate-200 pt-5 text-sm text-slate-500">
        Exemplo acadêmico de componentização e estilização com Tailwind CSS.
      </footer>
    </main>
  )
}