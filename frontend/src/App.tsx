
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Notebooks from './pages/Notebooks'
import Notas from './pages/Notas'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/notebooks" element={<Notebooks />} />
          <Route path="/notebooks/:id/notas" element={<Notas />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
