'use client'
import { useSession } from 'next-auth/react'
import NavBar from '@/src/components/NavBar'

const fakeClients = [
  { id: 'c1', name: 'Mario Rossi', email: 'mario.rossi@example.com' },
  { id: 'c2', name: 'Laura Bianchi', email: 'laura.bianchi@example.com' }
]

export default function Consulente() {
  const { data } = useSession()
  const email = data?.user?.email
  return (
    <div style={{ marginTop: 24 }}>
      <NavBar />
      <div className="card">
        <h2>Pannello Consulente</h2>
        <p>Utente loggato: {email}</p>
        <div style={{ marginTop: 12 }}>
          <h3>Clienti</h3>
          <ul>
            {fakeClients.map(c => <li key={c.id}>{c.name} — {c.email}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}
