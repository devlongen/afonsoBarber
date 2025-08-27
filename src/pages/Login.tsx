
import React from 'react'
import { useAuth } from '../hooks/useAuth'
import { Navigate } from 'react-router-dom'
import { Scissors, Phone } from 'lucide-react'
import toast from 'react-hot-toast'

const Login: React.FC = () => {
  const { isAuthenticated, signIn, loading } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/servicos" replace />
  }

  const handleLogin = async () => {
    try {
      await signIn()
      toast.success('Login realizado com sucesso!')
    } catch (error) {
      toast.error('Erro ao fazer login. Tente novamente.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Logo e Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-4 rounded-full">
              <Scissors className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Afonso Studio</h1>
          <p className="text-gray-400">Agende seus serviços com facilidade</p>
        </div>

        {/* Card de Login */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Bem-vindo!</h2>
            <p className="text-gray-600">Entre com sua conta para continuar</p>
          </div>

          {/* Informações sobre o login */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <Phone className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <p className="text-sm text-yellow-800 font-medium mb-1">
                  Login Seguro
                </p>
                <p className="text-xs text-yellow-700">
                  Utilize sua conta para acessar nossos serviços de agendamento
                </p>
              </div>
            </div>
          </div>

          {/* Botão de Login */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-yellow-600 hover:to-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Entrando...
              </div>
            ) : (
              'Entrar na Conta'
            )}
          </button>

          {/* Features */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-center text-sm text-gray-600 mb-4">Com sua conta você pode:</p>
            <div className="space-y-2">
              <div className="flex items-center text-sm text-gray-600">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                Agendar serviços online
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                Escolher seu profissional favorito
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                Gerenciar seus agendamentos
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            © 2025 Afonso Studio. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
