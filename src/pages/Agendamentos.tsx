
import React, { useState, useEffect } from 'react'
import { lumi } from '../lib/lumi'
import { useAuth } from '../hooks/useAuth'
import { Calendar, Clock, User, DollarSign, X, Edit3 } from 'lucide-react'
import toast from 'react-hot-toast'

interface Agendamento {
  _id: string
  user_id: string
  profissional_id: string
  servico_id: string
  data: string
  horario: string
  status: string
  observacoes: string
  valorTotal: number
  createdAt: string
}

interface AgendamentoCompleto extends Agendamento {
  profissional?: any
  servico?: any
}

const Agendamentos: React.FC = () => {
  const { user } = useAuth()
  const [agendamentos, setAgendamentos] = useState<AgendamentoCompleto[]>([])
  const [loading, setLoading] = useState(true)
  const [cancelando, setCancelando] = useState<string | null>(null)

  useEffect(() => {
    if (user) {
      fetchAgendamentos()
    }
  }, [user])

  const fetchAgendamentos = async () => {
    if (!user) return

    try {
      setLoading(true)
      const { list: agendamentosData } = await lumi.entities.agendamentos.list()
      const { list: profissionais } = await lumi.entities.profissionais.list()
      const { list: servicos } = await lumi.entities.servicos.list()

      // Filtrar agendamentos do usuário
      const meuAgendamentos = agendamentosData.filter((ag: Agendamento) => 
        ag.user_id === user.userId
      )

      // Enriquecer com dados do profissional e serviço
      const agendamentosCompletos = meuAgendamentos.map((agendamento: Agendamento) => {
        const profissional = profissionais.find((p: any) => p._id === agendamento.profissional_id)
        const servico = servicos.find((s: any) => s._id === agendamento.servico_id)
        
        return {
          ...agendamento,
          profissional,
          servico
        }
      })

      // Ordenar por data e horário
      agendamentosCompletos.sort((a, b) => {
        const dataA = new Date(`${a.data}T${a.horario}`)
        const dataB = new Date(`${b.data}T${b.horario}`)
        return dataB.getTime() - dataA.getTime()
      })

      setAgendamentos(agendamentosCompletos)
    } catch (error) {
      console.error('Erro ao carregar agendamentos:', error)
      toast.error('Erro ao carregar agendamentos')
    } finally {
      setLoading(false)
    }
  }

  const handleCancelar = async (agendamentoId: string) => {
    if (!confirm('Tem certeza que deseja cancelar este agendamento?')) {
      return
    }

    setCancelando(agendamentoId)
    try {
      await lumi.entities.agendamentos.update(agendamentoId, {
        status: 'cancelado',
        updatedAt: new Date().toISOString()
      })

      toast.success('Agendamento cancelado com sucesso')
      fetchAgendamentos()
    } catch (error) {
      console.error('Erro ao cancelar agendamento:', error)
      toast.error('Erro ao cancelar agendamento')
    } finally {
      setCancelando(null)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'agendado':
        return 'bg-blue-100 text-blue-800'
      case 'confirmado':
        return 'bg-green-100 text-green-800'
      case 'cancelado':
        return 'bg-red-100 text-red-800'
      case 'concluido':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'agendado':
        return 'Agendado'
      case 'confirmado':
        return 'Confirmado'
      case 'cancelado':
        return 'Cancelado'
      case 'concluido':
        return 'Concluído'
      default:
        return status
    }
  }

  const formatarData = (data: string) => {
    const [ano, mes, dia] = data.split('-')
    return `${dia}/${mes}/${ano}`
  }

  const isPodeAlterar = (agendamento: AgendamentoCompleto) => {
    const dataAgendamento = new Date(`${agendamento.data}T${agendamento.horario}`)
    const agora = new Date()
    const diferencaHoras = (dataAgendamento.getTime() - agora.getTime()) / (1000 * 60 * 60)
    
    return agendamento.status === 'agendado' && diferencaHoras > 2
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Meus Agendamentos</h1>
        <p className="text-gray-600">Gerencie seus agendamentos na barbearia</p>
      </div>

      {/* Lista de Agendamentos */}
      {agendamentos.length === 0 ? (
        <div className="text-center py-12">
          <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum agendamento encontrado</h3>
          <p className="text-gray-500 mb-6">Você ainda não possui agendamentos</p>
          <button
            onClick={() => window.location.href = '/servicos'}
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-2 px-6 rounded-lg font-medium hover:from-yellow-600 hover:to-yellow-700 transition-all duration-200"
          >
            Agendar Serviço
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {agendamentos.map(agendamento => (
            <div key={agendamento._id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {agendamento.servico?.nome || 'Serviço não encontrado'}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(agendamento.status)}`}>
                      {getStatusText(agendamento.status)}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-2" />
                      <span>{agendamento.profissional?.nome || 'Profissional não encontrado'}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>{formatarData(agendamento.data)}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      <span>{agendamento.horario}</span>
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-2" />
                      <span>R$ {agendamento.valorTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  {agendamento.observacoes && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700">
                        <strong>Observações:</strong> {agendamento.observacoes}
                      </p>
                    </div>
                  )}
                </div>

                {/* Ações */}
                {isPodeAlterar(agendamento) && (
                  <div className="flex flex-col space-y-2 md:ml-6">
                    <button
                      onClick={() => {
                        // Implementar reagendamento
                        toast.info('Funcionalidade de reagendamento em desenvolvimento')
                      }}
                      className="flex items-center justify-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
                    >
                      <Edit3 className="h-4 w-4 mr-1" />
                      Reagendar
                    </button>
                    <button
                      onClick={() => handleCancelar(agendamento._id)}
                      disabled={cancelando === agendamento._id}
                      className="flex items-center justify-center px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm disabled:opacity-50"
                    >
                      {cancelando === agendamento._id ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-1"></div>
                      ) : (
                        <X className="h-4 w-4 mr-1" />
                      )}
                      Cancelar
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Agendamentos
