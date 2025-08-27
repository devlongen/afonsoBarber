
import React from 'react'
import { useAuth } from '../hooks/useAuth'
import { User, Phone, Mail, Calendar, Clock } from 'lucide-react'

const Perfil: React.FC = () => {
  const { user, signOut } = useAuth()

  if (!user) {
    return null
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Meu Perfil</h1>
        <p className="text-gray-600">Gerencie suas informações pessoais</p>
      </div>

      {/* Informações do Usuário */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Informações Pessoais</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center space-x-3">
            <div className="bg-yellow-100 p-3 rounded-full">
              <User className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Nome</p>
              <p className="font-medium text-gray-900">{user.userName || 'Não informado'}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-3 rounded-full">
              <Mail className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium text-gray-900">{user.email || 'Não informado'}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-green-100 p-3 rounded-full">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Membro desde</p>
              <p className="font-medium text-gray-900">
                {user.createdTime ? new Date(user.createdTime).toLocaleDateString('pt-BR') : 'Não informado'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-purple-100 p-3 rounded-full">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Último acesso</p>
              <p className="font-medium text-gray-900">Agora</p>
            </div>
          </div>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Estatísticas</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg p-4">
              <p className="text-2xl font-bold">0</p>
              <p className="text-sm">Agendamentos Ativos</p>
            </div>
          </div>
          
          <div className="text-center">
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
              <p className="text-2xl font-bold">0</p>
              <p className="text-sm">Serviços Concluídos</p>
            </div>
          </div>
          
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
              <p className="text-2xl font-bold">0</p>
              <p className="text-sm">Pontos de Fidelidade</p>
            </div>
          </div>
        </div>
      </div>

      {/* Preferências */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Preferências</h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Notificações por Email</p>
              <p className="text-sm text-gray-500">Receber lembretes de agendamentos</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-yellow-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-500"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Notificações Push</p>
              <p className="text-sm text-gray-500">Receber notificações no dispositivo</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-yellow-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-500"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Ações da Conta */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Ações da Conta</h2>
        
        <div className="space-y-3">
          <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
            <p className="font-medium text-gray-900">Alterar Senha</p>
            <p className="text-sm text-gray-500">Atualize sua senha de acesso</p>
          </button>
          
          <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
            <p className="font-medium text-gray-900">Histórico de Agendamentos</p>
            <p className="text-sm text-gray-500">Veja todos os seus agendamentos passados</p>
          </button>
          
          <button
            onClick={signOut}
            className="w-full text-left px-4 py-3 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
          >
            <p className="font-medium text-red-900">Sair da Conta</p>
            <p className="text-sm text-red-600">Fazer logout do aplicativo</p>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Perfil
