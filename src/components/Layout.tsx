
import React from 'react'
import { useAuth } from '../hooks/useAuth'
import { Scissors, User, Calendar, LogOut } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, signOut } = useAuth()
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Scissors className="h-8 w-8 mr-3" />
              <h1 className="text-xl font-bold">Afonso Studio</h1>
            </div>
            
            {user && (
              <div className="flex items-center space-x-4">
                <span className="text-sm">Olá, {user.userName || 'Cliente'}</span>
                <button
                  onClick={signOut}
                  className="flex items-center text-sm hover:text-yellow-200 transition-colors"
                >
                  <LogOut className="h-4 w-4 mr-1" />
                  Sair
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Navigation */}
      {user && (
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-8">
              <Link
                to="/servicos"
                className={`flex items-center py-4 px-2 border-b-2 text-sm font-medium transition-colors ${
                  isActive('/servicos')
                    ? 'border-yellow-500 text-yellow-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Scissors className="h-4 w-4 mr-2" />
                Serviços
              </Link>
              
              <Link
                to="/agendamentos"
                className={`flex items-center py-4 px-2 border-b-2 text-sm font-medium transition-colors ${
                  isActive('/agendamentos')
                    ? 'border-yellow-500 text-yellow-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Calendar className="h-4 w-4 mr-2" />
                Meus Agendamentos
              </Link>
              
              <Link
                to="/perfil"
                className={`flex items-center py-4 px-2 border-b-2 text-sm font-medium transition-colors ${
                  isActive('/perfil')
                    ? 'border-yellow-500 text-yellow-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <User className="h-4 w-4 mr-2" />
                Perfil
              </Link>
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  )
}

export default Layout
