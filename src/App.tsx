import { Route, Routes } from 'react-router'
import AdminApp from './admin/AdminApp'
import Landing from './pages/Landing'

export default function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<AdminApp />} />
      <Route path="*" element={<Landing />} />
    </Routes>
  )
}
