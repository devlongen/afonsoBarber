
import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { lumi } from '../lib/lumi'
import { useAuth } from '../hooks/useAuth'
import { Calendar, Clock, User, Star, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

interface Servico {
  _id: string
  nome: string
  preco: number
  duracao: number
}

interface Profissional {
  _id: string
  nome: string
  foto: string
  especialidades: string[]
  experiencia: string
  avaliacao: number
  horarioInicio: string
  horarioFim: string
  diasTrabalho: string[]
  ativo: boolean
}

interface Agendamento {
  _id: string
  profissional_id: string
  data: string
  horario: string
  status: string
  servico_id: string
  duracao?: number
}

const Agendar: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const servico = location.state?.servico as Servico

  const [profissionais, setProfissionais] = useState<Profissional[]>([])
  const [profissionalSelecionado, setProfissionalSelecionado] = useState<Profissional | null>(null)
  const [dataSelecionada, setDataSelecionada] = useState('')
  const [horarioSelecionado, setHorarioSelecionado] = useState('')
  const [horariosDisponiveis, setHorariosDisponiveis] = useState<string[]>([])
  const [observacoes, setObservacoes] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadingProfissionais, setLoadingProfissionais] = useState(true)
  const [servicos, setServicos] = useState<Servico[]>([])

  useEffect(() => {
    if (!servico) {
      navigate('/servicos')
      return
    }
    fetchProfissionais()
    fetchServicos()
  }, [servico])

  useEffect(() => {
    if (profissionalSelecionado && dataSelecionada) {
      gerarHorariosDisponiveis()
    }
  }, [profissionalSelecionado, dataSelecionada])

  const fetchProfissionais = async () => {
    try {
      setLoadingProfissionais(true)
      const { list } = await lumi.entities.profissionais.list()
      const profissionaisAtivos = list.filter((prof: Profissional) => 
        prof.ativo && prof.especialidades.includes(servico.nome.toLowerCase().includes('corte') ? 'corte' : 
                                                   servico.nome.toLowerCase().includes('barba') ? 'barba' : 
                                                   servico.nome.toLowerCase().includes('combo') ? 'combo' : 'tratamento')
      )
      setProfissionais(profissionaisAtivos)
    } catch (error) {
      console.error('Erro ao carregar profissionais:', error)
      toast.error('Erro ao carregar profissionais')
    } finally {
      setLoadingProfissionais(false)
    }
  }

  const fetchServicos = async () => {
    try {
      const { list } = await lumi.entities.servicos.list()
      setServicos(list)
    } catch (error) {
      console.error('Erro ao carregar serviços:', error)
    }
  }

  // Função para converter horário string em minutos
  const horarioParaMinutos = (horario: string): number => {
    const [horas, minutos] = horario.split(':').map(Number)
    return horas * 60 + minutos
  }

  // Função para converter minutos em horário string
  const minutosParaHorario = (minutos: number): string => {
    const horas = Math.floor(minutos / 60)
    const mins = minutos % 60
    return `${horas.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`
  }

  // Função para verificar se há conflito de horários
  const verificarConflito = (
    novoHorario: string, 
    novaDuracao: number, 
    agendamentosExistentes: Agendamento[]
  ): boolean => {
    const novoInicio = horarioParaMinutos(novoHorario)
    const novoFim = novoInicio + novaDuracao

    for (const agendamento of agendamentosExistentes) {
      // Buscar duração do serviço existente
      const servicoExistente = servicos.find(s => s._id === agendamento.servico_id)
      const duracaoExistente = servicoExistente?.duracao || 30 // fallback para 30 min
      
      const inicioExistente = horarioParaMinutos(agendamento.horario)
      const fimExistente = inicioExistente + duracaoExistente

      // Verificar sobreposição
      if (
        (novoInicio >= inicioExistente && novoInicio < fimExistente) || // Novo inicia durante existente
        (novoFim > inicioExistente && novoFim <= fimExistente) || // Novo termina durante existente
        (novoInicio <= inicioExistente && novoFim >= fimExistente) // Novo engloba existente
      ) {
        return true // Há conflito
      }
    }

    return false // Sem conflito
  }

  const gerarHorariosDisponiveis = async () => {
    if (!profissionalSelecionado || !dataSelecionada) return

    try {
      // Buscar agendamentos existentes para o profissional na data
      const { list: agendamentos } = await lumi.entities.agendamentos.list()
      const agendamentosData = agendamentos.filter((ag: Agendamento) => 
        ag.profissional_id === profissionalSelecionado._id && 
        ag.data === dataSelecionada &&
        ag.status !== 'cancelado'
      )

      // Gerar todos os horários possíveis
      const inicio = profissionalSelecionado.horarioInicio
      const fim = profissionalSelecionado.horarioFim
      const duracaoServico = servico.duracao

      const horarios: string[] = []
      let horaAtual = parseInt(inicio.split(':')[0])
      let minutoAtual = parseInt(inicio.split(':')[1])

      const horaFim = parseInt(fim.split(':')[0])
      const minutoFim = parseInt(fim.split(':')[1])

      while (horaAtual < horaFim || (horaAtual === horaFim && minutoAtual <= minutoFim)) {
        const horarioStr = `${horaAtual.toString().padStart(2, '0')}:${minutoAtual.toString().padStart(2, '0')}`
        
        // Verificar se o horário + duração do serviço não ultrapassa o fim do expediente
        const inicioMinutos = horarioParaMinutos(horarioStr)
        const fimServicoMinutos = inicioMinutos + duracaoServico
        const fimExpedienteMinutos = horarioParaMinutos(fim)

        if (fimServicoMinutos <= fimExpedienteMinutos) {
          // Verificar se não há conflito com agendamentos existentes
          if (!verificarConflito(horarioStr, duracaoServico, agendamentosData)) {
            horarios.push(horarioStr)
          }
        }

        minutoAtual += 30 // Intervalos de 30 minutos
        if (minutoAtual >= 60) {
          horaAtual++
          minutoAtual = 0
        }
      }

      setHorariosDisponiveis(horarios)
    } catch (error) {
      console.error('Erro ao gerar horários:', error)
      toast.error('Erro ao carregar horários disponíveis')
    }
  }

  const handleAgendar = async () => {
    if (!profissionalSelecionado || !dataSelecionada || !horarioSelecionado) {
      toast.error('Preencha todos os campos obrigatórios')
      return
    }

    setLoading(true)
    try {
      // Verificação final antes de agendar
      const { list: agendamentos } = await lumi.entities.agendamentos.list()
      const agendamentosData = agendamentos.filter((ag: Agendamento) => 
        ag.profissional_id === profissionalSelecionado._id && 
        ag.data === dataSelecionada &&
        ag.status !== 'cancelado'
      )

      if (verificarConflito(horarioSelecionado, servico.duracao, agendamentosData)) {
        toast.error('Horário não está mais disponível. Por favor, escolha outro horário.')
        await gerarHorariosDisponiveis() // Atualizar horários disponíveis
        return
      }

      await lumi.entities.agendamentos.create({
        user_id: user?.userId || '',
        profissional_id: profissionalSelecionado._id,
        servico_id: servico._id,
        data: dataSelecionada,
        horario: horarioSelecionado,
        status: 'agendado',
        observacoes,
        valorTotal: servico.preco,
        creator: user?.userId || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })

      toast.success('Agendamento realizado com sucesso!')
      navigate('/agendamentos')
    } catch (error) {
      console.error('Erro ao agendar:', error)
      toast.error('Erro ao realizar agendamento')
    } finally {
      setLoading(false)
    }
  }

  const getDataMinima = () => {
    const hoje = new Date()
    return hoje.toISOString().split('T')[0]
  }

  const formatarDuracao = (minutos: number): string => {
    if (minutos < 60) {
      return `${minutos} minutos`
    } else {
      const horas = Math.floor(minutos / 60)
      const mins = minutos % 60
      if (mins === 0) {
        return `${horas}h`
      } else {
        return `${horas}h ${mins}min`
      }
    }
  }

  if (!servico) {
    return null
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/servicos')}
          className="flex items-center text-gray-600 hover:text-gray-800"
        >
          <ArrowLeft className="h-5 w-5 mr-1" />
          Voltar
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Agendar Serviço</h1>
      </div>

      {/* Serviço Selecionado */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">Serviço Selecionado</h2>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium text-gray-800">{servico.nome}</h3>
            <p className="text-sm text-gray-600">{formatarDuracao(servico.duracao)}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold text-green-600">R$ {servico.preco.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Seleção de Profissional */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <User className="h-5 w-5 mr-2" />
          Escolha o Profissional
        </h2>
        
        {loadingProfissionais ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profissionais.map(profissional => (
              <div
                key={profissional._id}
                onClick={() => setProfissionalSelecionado(profissional)}
                className={`border rounded-lg p-4 cursor-pointer transition-all ${
                  profissionalSelecionado?._id === profissional._id
                    ? 'border-yellow-500 bg-yellow-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={profissional.foto}
                    alt={profissional.nome}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{profissional.nome}</h3>
                    <p className="text-sm text-gray-600">{profissional.experiencia} de experiência</p>
                    <div className="flex items-center mt-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{profissional.avaliacao}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Seleção de Data */}
      {profissionalSelecionado && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Escolha a Data
          </h2>
          <input
            type="date"
            value={dataSelecionada}
            onChange={(e) => setDataSelecionada(e.target.value)}
            min={getDataMinima()}
            className="w-full md:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
        </div>
      )}

      {/* Seleção de Horário */}
      {profissionalSelecionado && dataSelecionada && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Clock className="h-5 w-5 mr-2" />
            Escolha o Horário
          </h2>
          
          {horariosDisponiveis.length > 0 ? (
            <>
              <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Atenção:</strong> Este serviço tem duração de {formatarDuracao(servico.duracao)}. 
                  O horário ficará bloqueado durante todo este período.
                </p>
              </div>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {horariosDisponiveis.map(horario => {
                  const inicioMinutos = horarioParaMinutos(horario)
                  const fimMinutos = inicioMinutos + servico.duracao
                  const horarioFim = minutosParaHorario(fimMinutos)
                  
                  return (
                    <button
                      key={horario}
                      onClick={() => setHorarioSelecionado(horario)}
                      className={`py-3 px-2 rounded-lg text-sm font-medium transition-colors ${
                        horarioSelecionado === horario
                          ? 'bg-yellow-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                      title={`${horario} até ${horarioFim}`}
                    >
                      <div>{horario}</div>
                      <div className="text-xs opacity-75">até {horarioFim}</div>
                    </button>
                  )
                })}
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-2">Nenhum horário disponível para esta data</p>
              <p className="text-sm text-gray-400">
                Todos os horários estão ocupados ou não há tempo suficiente para este serviço
              </p>
            </div>
          )}
        </div>
      )}

      {/* Observações */}
      {profissionalSelecionado && dataSelecionada && horarioSelecionado && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Observações (Opcional)</h2>
          <textarea
            value={observacoes}
            onChange={(e) => setObservacoes(e.target.value)}
            placeholder="Alguma observação especial para o profissional?"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            rows={3}
          />
        </div>
      )}

      {/* Botão de Confirmar */}
      {profissionalSelecionado && dataSelecionada && horarioSelecionado && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div>
              <p className="text-lg font-semibold text-gray-900">Total: R$ {servico.preco.toFixed(2)}</p>
              <p className="text-sm text-gray-600">
                {profissionalSelecionado.nome} • {dataSelecionada} • {horarioSelecionado}
              </p>
              <p className="text-xs text-gray-500">
                Duração: {formatarDuracao(servico.duracao)}
              </p>
            </div>
            <button
              onClick={handleAgendar}
              disabled={loading}
              className="w-full md:w-auto bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-8 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {loading ? 'Agendando...' : 'Confirmar Agendamento'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Agendar
