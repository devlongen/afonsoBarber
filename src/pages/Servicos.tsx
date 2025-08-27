
import React, { useState, useEffect } from 'react'
import { lumi } from '../lib/lumi'
import { useNavigate } from 'react-router-dom'
import { Clock, DollarSign, Filter } from 'lucide-react'
import toast from 'react-hot-toast'

interface Servico {
  _id: string
  nome: string
  descricao: string
  preco: number
  duracao: number
  categoria: string
  ativo: boolean
  imagemUrl?: string
}

const Servicos: React.FC = () => {
  const [servicos, setServicos] = useState<Servico[]>([])
  const [loading, setLoading] = useState(true)
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>('todas')
  const navigate = useNavigate()

  const categorias = [
    { value: 'todas', label: 'Todos os Serviços' },
    { value: 'corte', label: 'Cortes' },
    { value: 'barba', label: 'Barba' },
    { value: 'combo', label: 'Combos' },
    { value: 'tratamento', label: 'Tratamentos' }
  ]

  useEffect(() => {
    fetchServicos()
  }, [])

  const fetchServicos = async () => {
    try {
      setLoading(true)
      const { list } = await lumi.entities.servicos.list()
      setServicos(list.filter((servico: Servico) => servico.ativo))
    } catch (error) {
      console.error('Erro ao carregar serviços:', error)
      toast.error('Erro ao carregar serviços')
    } finally {
      setLoading(false)
    }
  }

  const servicosFiltrados = servicos.filter(servico => 
    categoriaFiltro === 'todas' || servico.categoria === categoriaFiltro
  )

  const handleSelecionarServico = (servico: Servico) => {
    navigate('/agendar', { state: { servico } })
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Nossos Serviços</h1>
        <p className="text-gray-600">Escolha o serviço perfeito para você</p>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex items-center mb-4">
          <Filter className="h-5 w-5 text-gray-500 mr-2" />
          <span className="font-medium text-gray-700">Filtrar por categoria:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {categorias.map(categoria => (
            <button
              key={categoria.value}
              onClick={() => setCategoriaFiltro(categoria.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                categoriaFiltro === categoria.value
                  ? 'bg-yellow-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {categoria.label}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de Serviços */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {servicosFiltrados.map(servico => (
          <div key={servico._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48">
              <img
                src={servico.imagemUrl || 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg'}
                alt={servico.nome}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  servico.categoria === 'corte' ? 'bg-blue-100 text-blue-800' :
                  servico.categoria === 'barba' ? 'bg-green-100 text-green-800' :
                  servico.categoria === 'combo' ? 'bg-purple-100 text-purple-800' :
                  'bg-orange-100 text-orange-800'
                }`}>
                  {servico.categoria.charAt(0).toUpperCase() + servico.categoria.slice(1)}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{servico.nome}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{servico.descricao}</p>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center text-gray-700">
                  <DollarSign className="h-4 w-4 mr-1" />
                  <span className="font-semibold">R$ {servico.preco.toFixed(2)}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Clock className="h-4 w-4 mr-1" />
                  <span className="text-sm">{servico.duracao}min</span>
                </div>
              </div>
              
              <button
                onClick={() => handleSelecionarServico(servico)}
                className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-2 px-4 rounded-lg font-medium hover:from-yellow-600 hover:to-yellow-700 transition-all duration-200"
              >
                Agendar Agora
              </button>
            </div>
          </div>
        ))}
      </div>

      {servicosFiltrados.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Nenhum serviço encontrado para esta categoria</p>
        </div>
      )}
    </div>
  )
}

export default Servicos
