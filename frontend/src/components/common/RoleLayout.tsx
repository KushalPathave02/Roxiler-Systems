import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'

export function RoleLayout() {
  return <div className="app-shell"><Sidebar /><main className="main-area"><Navbar /><section className="content"><Outlet /><footer className="footer"><span>© 2025 RateSphere</span><span>Made for better decisions <span className="footer-heart">✳</span></span></footer></section></main></div>
}
