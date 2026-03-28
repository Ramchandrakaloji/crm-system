import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Orders from './pages/Orders';
import AIAssistant from './pages/AIAssistant';
import Workflows from './pages/Workflows';
import Agent from './pages/Agent';

const nav = [
  { path: '/', label: 'Dashboard' },
  { path: '/customers', label: 'Customers' },
  { path: '/orders', label: 'Orders' },
  { path: '/ai', label: 'AI Assistant' },
  { path: '/workflows', label: 'Workflows' },
  { path: '/agent', label: 'AI Agent' },
];

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: 'sans-serif', minHeight: '100vh', background: '#f5f5f5' }}>
        <nav style={{ background: '#1a1a2e', padding: '14px 30px', display: 'flex', gap: 24, alignItems: 'center' }}>
          <span style={{ color: '#fff', fontWeight: 700, fontSize: 18, marginRight: 20 }}>CRM System</span>
          {nav.map(n => (
            <NavLink key={n.path} to={n.path} end={n.path === '/'}
              style={({ isActive }) => ({
                color: isActive ? '#4fc3f7' : '#ccc',
                textDecoration: 'none', fontSize: 14, fontWeight: isActive ? 600 : 400
              })}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div style={{ padding: 30 }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/ai" element={<AIAssistant />} />
            <Route path="/workflows" element={<Workflows />} />
            <Route path="/agent" element={<Agent />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}