import LoginForm from '../components/admin/LoginForm.jsx'
import OwnerGate from '../components/admin/OwnerGate.jsx'
import Loading from '../components/Loading.jsx'
import { useSession } from '../hooks/useSession.js'

function AdminPage() {
  const session = useSession()

  return (
    <section className="page">
      {session === undefined && <Loading />}
      {session === null && <LoginForm />}
      {session && <OwnerGate key={session.user.id} />}
    </section>
  )
}

export default AdminPage
