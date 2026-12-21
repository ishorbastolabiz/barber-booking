import Dashboard from '../components/admin/Dashboard.jsx'
import LoginForm from '../components/admin/LoginForm.jsx'

function AdminPage({ isLoggedIn, onLogin, onLogout }) {
  return (
    <section className="page">
      {isLoggedIn ? <Dashboard onLogout={onLogout} /> : <LoginForm onLogin={onLogin} />}
    </section>
  )
}

export default AdminPage
