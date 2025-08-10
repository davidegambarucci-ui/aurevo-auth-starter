'use client'
import { useSession } from 'next-auth/react'
import NavBar from '@/src/components/NavBar'

export default function Dashboard() {
  const { data } = useSession()
  const email = data?.user?.email
  return (
    <div style={{ marginTop: 24 }}>
      <NavBar />
      <div className="card">
        <h2>Dashboard Cliente</h2>
        <p>Benvenuto, {email}. Qui andranno grafici e budget.</p>
      </div>
    </div>
  )
}
