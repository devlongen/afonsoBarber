
import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAuth } from './hooks/useAuth'
import Layout from './components/Layout'
import Login from './pages/Login'
import Servicos from './pages/Servicos'
import Agendar from './pages/Agendar'
import Agendamentos from './pages/Agendamentos'
import Perfil from './pages/Perfil'

function App() {
  const { isAuthenticated } = useAuth()

  return (
    <>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            style: {
              background: '#10b981',
            },
          },
          error: {
            style: {
              background: '#ef4444',
            },
          },
        }}
      />
      
      <Router>
        <Routes>
          <Route 
            path="/login" 
            element={isAuthenticated ? <Navigate to="/servicos" replace /> : <Login />} 
          />
          
          <Route 
            path="/" 
            element={isAuthenticated ? <Navigate to="/servicos" replace /> : <Navigate to="/login" replace />} 
          />
          
          <Route path="/servicos" element={
            isAuthenticated ? (
              <Layout>
                <Servicos />
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          <Route path="/agendar" element={
            isAuthenticated ? (
              <Layout>
                <Agendar />
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          <Route path="/agendamentos" element={
            isAuthenticated ? (
              <Layout>
                <Agendamentos />
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          <Route path="/perfil" element={
            isAuthenticated ? (
              <Layout>
                <Perfil />
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          } />
        </Routes>
      </Router>
    </>
  )
}

export default App
