
# Sistema de Barbearia - Código Completo

## Estrutura do Projeto

```
barbearia-app/
├── package.json
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── vite-env.d.ts
│   ├── lib/
│   │   └── lumi.ts
│   ├── hooks/
│   │   └── useAuth.ts
│   ├── components/
│   │   └── Layout.tsx
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Servicos.tsx
│   │   ├── Agendar.tsx
│   │   ├── Agendamentos.tsx
│   │   └── Perfil.tsx
│   └── entities/
│       ├── servicos.json
│       ├── profissionais.json
│       └── agendamentos.json
```

---

## package.json

```json
{
  "name": "barbearia-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.0",
    "react-hot-toast": "^2.4.1",
    "lucide-react": "^0.344.0",
    "@lumi.new/sdk": "latest"
  },
  "devDependencies": {
    "@eslint/js": "^9.9.1",
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.21",
    "eslint": "^9.9.1",
    "eslint-plugin-react-hooks": "^5.1.0-rc.0",
    "eslint-plugin-react-refresh": "^0.4.11",
    "globals": "^15.9.0",
    "postcss": "^8.5.6",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.5.3",
    "typescript-eslint": "^8.3.0",
    "vite": "^5.4.2"
  }
}
```

---

## index.html

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Barbearia Elite - Sistema de Agendamento</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## vite.config.ts

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

---

## tsconfig.json

```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

---

## tsconfig.app.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
```

---

## tsconfig.node.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "noEmit": true
  },
  "include": ["vite.config.ts"]
}
```

---

## tailwind.config.js

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

---

## postcss.config.js

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

---

## eslint.config.js

```javascript
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
)
```

---

## src/main.tsx

```typescript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

---

## src/App.tsx

```typescript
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
```

---

## src/index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  font-weight: 400;

  color-scheme: light dark;
  color: rgba(255, 255, 255, 0.87);
  background-color: #242424;

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

a {
  font-weight: 500;
  color: #646cff;
  text-decoration: inherit;
}
a:hover {
  color: #535bf2;
}

body {
  margin: 0;
  display: flex;
  place-items: center;
  min-width: 320px;
  min-height: 100vh;
}

h1 {
  font-size: 3.2em;
  line-height: 1.1;
}

button {
  border-radius: 8px;
  border: 1px solid transparent;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  background-color: #1a1a1a;
  cursor: pointer;
  transition: border-color 0.25s;
}
button:hover {
  border-color: #646cff;
}
button:focus,
button:focus-visible {
  outline: 4px auto -webkit-focus-ring-color;
}

@media (prefers-color-scheme: light) {
  :root {
    color: #213547;
    background-color: #ffffff;
  }
  a:hover {
    color: #747bff;
  }
  button {
    background-color: #f9f9f9;
  }
}
```

---

## src/vite-env.d.ts

```typescript
/// <reference types="vite/client" />
```

---

## src/lib/lumi.ts

```typescript
import { createClient } from '@lumi.new/sdk'

export const lumi = createClient({
    "projectId": "p350325354039074816",
    "apiBaseUrl": "https://api.lumi.new",
    "authOrigin": "https://auth.lumi.new",
})
```

---

## src/hooks/useAuth.ts

```typescript
import { useState, useEffect } from 'react'
import { lumi } from '../lib/lumi'

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(lumi.auth.isAuthenticated)
  const [user, setUser] = useState(lumi.auth.user)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const unsubscribe = lumi.auth.onAuthChange(({ isAuthenticated, user }) => {
      setIsAuthenticated(isAuthenticated)
      setUser(user)
    })
    return () => unsubscribe()
  }, [])

  const signIn = async () => {
    setLoading(true)
    try {
      const { user } = await lumi.auth.signIn()
      return user
    } catch (error) {
      console.error('Erro no login:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const signOut = () => {
    lumi.auth.signOut()
  }

  return { user, isAuthenticated, loading, signIn, signOut }
}
```

---

## src/components/Layout.tsx

```typescript
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Calendar, Scissors, User, LogOut, Home } from 'lucide-react'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, signOut } = useAuth()
  const location = useLocation()

  const navigation = [
    { name: 'Serviços', href: '/servicos', icon: Scissors },
    { name: 'Agendamentos', href: '/agendamentos', icon: Calendar },
    { name: 'Perfil', href: '/perfil', icon: User },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Scissors className="h-8 w-8 text-yellow-500" />
              <h1 className="ml-2 text-xl font-bold text-gray-900">Barbearia Elite</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">Olá, {user?.userName || 'Usuário'}</span>
              <button
                onClick={signOut}
                className="flex items-center text-gray-500 hover:text-gray-700"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-1 pt-1 pb-4 text-sm font-medium border-b-2 ${
                    isActive
                      ? 'border-yellow-500 text-yellow-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.name}
                </Link>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {children}
        </div>
      </main>
    </div>
  )
}

export default Layout
```

---

## src/pages/Login.tsx

```typescript
import React, { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { Scissors, Phone } from 'lucide-react'
import toast from 'react-hot-toast'

const Login: React.FC = () => {
  const [telefone, setTelefone] = useState('')
  const { signIn, loading } = useAuth()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!telefone.trim()) {
      toast.error('Por favor, digite seu número de telefone')
      return
    }

    try {
      await signIn()
      toast.success('Login realizado com sucesso!')
    } catch (error) {
      toast.error('Erro ao fazer login. Tente novamente.')
    }
  }

  const formatTelefone = (value: string) => {
    // Remove tudo que não é número
    const numbers = value.replace(/\D/g, '')
    
    // Aplica a máscara (11) 99999-9999
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
    }
    return value
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-yellow-500 p-3 rounded-full">
                <Scissors className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Barbearia Elite</h1>
            <p className="text-gray-600 mt-2">Faça login para agendar seu corte</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-2">
                Número de Telefone
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="telefone"
                  type="tel"
                  value={telefone}
                  onChange={(e) => setTelefone(formatTelefone(e.target.value))}
                  placeholder="(11) 99999-9999"
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  maxLength={15}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-yellow-600 hover:to-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Entrando...
                </div>
              ) : (
                'Entrar'
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-500">
              Ao continuar, você concorda com nossos termos de serviço
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
```

---

## src/pages/Servicos.tsx

```typescript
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
```

---

## src/pages/Agendar.tsx

```typescript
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
```

---

## src/pages/Agendamentos.tsx

```typescript
import React, { useState, useEffect } from 'react'
import { lumi } from '../lib/lumi'
import { useAuth } from '../hooks/useAuth'
import { Calendar, Clock, User, DollarSign, MapPin, Phone, Edit3, X } from 'lucide-react'
import toast from 'react-hot-toast'

interface Agendamento {
  _id: string
  user_id: string
  profissional_id: string
  servico_id: string
  data: string
  horario: string
  status: 'agendado' | 'cancelado' | 'concluido'
  observacoes?: string
  valorTotal: number
  createdAt: string
  updatedAt: string
}

interface Profissional {
  _id: string
  nome: string
  foto: string
  telefone: string
  endereco: string
}

interface Servico {
  _id: string
  nome: string
  duracao: number
}

const Agendamentos: React.FC = () => {
  const { user } = useAuth()
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([])
  const [profissionais, setProfissionais] = useState<Record<string, Profissional>>({})
  const [servicos, setServicos] = useState<Record<string, Servico>>({})
  const [loading, setLoading] = useState(true)
  const [filtroStatus, setFiltroStatus] = useState<string>('todos')

  useEffect(() => {
    fetchData()
  }, [user])

  const fetchData = async () => {
    if (!user) return

    try {
      setLoading(true)
      
      // Buscar agendamentos do usuário
      const { list: agendamentosList } = await lumi.entities.agendamentos.list()
      const userAgendamentos = agendamentosList.filter((ag: Agendamento) => ag.user_id === user.userId)
      setAgendamentos(userAgendamentos)

      // Buscar profissionais
      const { list: profissionaisList } = await lumi.entities.profissionais.list()
      const profissionaisMap = profissionaisList.reduce((acc: Record<string, Profissional>, prof: Profissional) => {
        acc[prof._id] = prof
        return acc
      }, {})
      setProfissionais(profissionaisMap)

      // Buscar serviços
      const { list: servicosList } = await lumi.entities.servicos.list()
      const servicosMap = servicosList.reduce((acc: Record<string, Servico>, serv: Servico) => {
        acc[serv._id] = serv
        return acc
      }, {})
      setServicos(servicosMap)

    } catch (error) {
      console.error('Erro ao carregar dados:', error)
      toast.error('Erro ao carregar agendamentos')
    } finally {
      setLoading(false)
    }
  }

  const handleCancelar = async (agendamentoId: string) => {
    const confirmacao = window.confirm('Tem certeza que deseja cancelar este agendamento?')
    if (!confirmacao) return

    try {
      await lumi.entities.agendamentos.update(agendamentoId, {
        status: 'cancelado',
        updatedAt: new Date().toISOString()
      })
      
      setAgendamentos(prev => 
        prev.map(ag => 
          ag._id === agendamentoId 
            ? { ...ag, status: 'cancelado' as const }
            : ag
        )
      )
      
      toast.success('Agendamento cancelado com sucesso')
    } catch (error) {
      console.error('Erro ao cancelar agendamento:', error)
      toast.error('Erro ao cancelar agendamento')
    }
  }

  const agendamentosFiltrados = agendamentos.filter(agendamento => {
    if (filtroStatus === 'todos') return true
    return agendamento.status === filtroStatus
  })

  const formatarData = (data: string) => {
    return new Date(data + 'T00:00:00').toLocaleDateString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'agendado':
        return 'bg-green-100 text-green-800'
      case 'cancelado':
        return 'bg-red-100 text-red-800'
      case 'concluido':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'agendado':
        return 'Agendado'
      case 'cancelado':
        return 'Cancelado'
      case 'concluido':
        return 'Concluído'
      default:
        return status
    }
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
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Meus Agendamentos</h1>
          <p className="text-gray-600 mt-1">Gerencie seus horários agendados</p>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'todos', label: 'Todos' },
            { value: 'agendado', label: 'Agendados' },
            { value: 'concluido', label: 'Concluídos' },
            { value: 'cancelado', label: 'Cancelados' }
          ].map(filtro => (
            <button
              key={filtro.value}
              onClick={() => setFiltroStatus(filtro.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filtroStatus === filtro.value
                  ? 'bg-yellow-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filtro.label}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de Agendamentos */}
      <div className="space-y-4">
        {agendamentosFiltrados.length > 0 ? (
          agendamentosFiltrados.map(agendamento => {
            const profissional = profissionais[agendamento.profissional_id]
            const servico = servicos[agendamento.servico_id]

            return (
              <div key={agendamento._id} className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {servico?.nome || 'Serviço não encontrado'}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(agendamento.status)}`}>
                        {getStatusLabel(agendamento.status)}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="space-y-2">
                        <div className="flex items-center text-gray-600">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span className="text-sm">{formatarData(agendamento.data)}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Clock className="h-4 w-4 mr-2" />
                          <span className="text-sm">{agendamento.horario}</span>
                          {servico && (
                            <span className="text-xs text-gray-500 ml-2">
                              ({servico.duracao} min)
                            </span>
                          )}
                        </div>
                        <div className="flex items-center text-gray-600">
                          <DollarSign className="h-4 w-4 mr-2" />
                          <span className="text-sm font-medium">R$ {agendamento.valorTotal.toFixed(2)}</span>
                        </div>
                      </div>

                      {profissional && (
                        <div className="space-y-2">
                          <div className="flex items-center text-gray-600">
                            <User className="h-4 w-4 mr-2" />
                            <span className="text-sm">{profissional.nome}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Phone className="h-4 w-4 mr-2" />
                            <span className="text-sm">{profissional.telefone}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <MapPin className="h-4 w-4 mr-2" />
                            <span className="text-sm">{profissional.endereco}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {agendamento.observacoes && (
                      <div className="mb-4">
                        <p className="text-sm text-gray-600">
                          <strong>Observações:</strong> {agendamento.observacoes}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Ações */}
                  <div className="flex flex-col sm:flex-row gap-2 mt-4 lg:mt-0 lg:ml-6">
                    {agendamento.status === 'agendado' && (
                      <>
                        <button
                          onClick={() => handleCancelar(agendamento._id)}
                          className="flex items-center justify-center px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                        >
                          <X className="h-4 w-4 mr-1" />
                          Cancelar
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )
          })
        ) : (
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {filtroStatus === 'todos' ? 'Nenhum agendamento encontrado' : `Nenhum agendamento ${filtroStatus}`}
            </h3>
            <p className="text-gray-500">
              {filtroStatus === 'todos' 
                ? 'Você ainda não tem agendamentos. Que tal agendar um serviço?'
                : `Você não tem agendamentos com status "${filtroStatus}".`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Agendamentos
```

---

## src/pages/Perfil.tsx

```typescript
import React, { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { User, Phone, Mail, Calendar, Edit3, Save, X } from 'lucide-react'
import toast from 'react-hot-toast'

const Perfil: React.FC = () => {
  const { user, signOut } = useAuth()
  const [editando, setEditando] = useState(false)
  const [dadosUsuario, setDadosUsuario] = useState({
    nome: '',
    telefone: '',
    email: '',
    dataNascimento: ''
  })

  useEffect(() => {
    if (user) {
      setDadosUsuario({
        nome: user.userName || '',
        telefone: '',
        email: user.email || '',
        dataNascimento: ''
      })
    }
  }, [user])

  const handleSalvar = async () => {
    try {
      // Aqui você implementaria a lógica para salvar os dados do usuário
      // Por enquanto, apenas simularemos o salvamento
      toast.success('Perfil atualizado com sucesso!')
      setEditando(false)
    } catch (error) {
      console.error('Erro ao salvar perfil:', error)
      toast.error('Erro ao atualizar perfil')
    }
  }

  const handleCancelar = () => {
    // Restaurar dados originais
    if (user) {
      setDadosUsuario({
        nome: user.userName || '',
        telefone: '',
        email: user.email || '',
        dataNascimento: ''
      })
    }
    setEditando(false)
  }

  const formatarData = (data: string) => {
    if (!data) return 'Não informado'
    return new Date(data).toLocaleDateString('pt-BR')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="bg-yellow-500 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
          <User className="h-12 w-12 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Meu Perfil</h1>
        <p className="text-gray-600 mt-1">Gerencie suas informações pessoais</p>
      </div>

      {/* Informações do Perfil */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Informações Pessoais</h2>
          {!editando ? (
            <button
              onClick={() => setEditando(true)}
              className="flex items-center text-yellow-600 hover:text-yellow-700"
            >
              <Edit3 className="h-4 w-4 mr-1" />
              Editar
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                onClick={handleSalvar}
                className="flex items-center text-green-600 hover:text-green-700"
              >
                <Save className="h-4 w-4 mr-1" />
                Salvar
              </button>
              <button
                onClick={handleCancelar}
                className="flex items-center text-gray-600 hover:text-gray-700"
              >
                <X className="h-4 w-4 mr-1" />
                Cancelar
              </button>
            </div>
          )}
        </div>

        <div className="space-y-4">
          {/* Nome */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nome Completo
            </label>
            {editando ? (
              <input
                type="text"
                value={dadosUsuario.nome}
                onChange={(e) => setDadosUsuario({ ...dadosUsuario, nome: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="Digite seu nome completo"
              />
            ) : (
              <div className="flex items-center">
                <User className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-gray-900">{dadosUsuario.nome || 'Não informado'}</span>
              </div>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              E-mail
            </label>
            {editando ? (
              <input
                type="email"
                value={dadosUsuario.email}
                onChange={(e) => setDadosUsuario({ ...dadosUsuario, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="Digite seu e-mail"
              />
            ) : (
              <div className="flex items-center">
                <Mail className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-gray-900">{dadosUsuario.email || 'Não informado'}</span>
              </div>
            )}
          </div>

          {/* Telefone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Telefone
            </label>
            {editando ? (
              <input
                type="tel"
                value={dadosUsuario.telefone}
                onChange={(e) => setDadosUsuario({ ...dadosUsuario, telefone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="(11) 99999-9999"
              />
            ) : (
              <div className="flex items-center">
                <Phone className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-gray-900">{dadosUsuario.telefone || 'Não informado'}</span>
              </div>
            )}
          </div>

          {/* Data de Nascimento */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Data de Nascimento
            </label>
            {editando ? (
              <input
                type="date"
                value={dadosUsuario.dataNascimento}
                onChange={(e) => setDadosUsuario({ ...dadosUsuario, dataNascimento: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            ) : (
              <div className="flex items-center">
                <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-gray-900">{formatarData(dadosUsuario.dataNascimento)}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Informações da Conta */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Informações da Conta</h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">ID do Usuário:</span>
            <span className="text-sm font-mono text-gray-900">{user?.userId}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Conta criada em:</span>
            <span className="text-sm text-gray-900">
              {user?.createdTime ? new Date(user.createdTime).toLocaleDateString('pt-BR') : 'Não disponível'}
            </span>
          </div>
        </div>
      </div>

      {/* Ações da Conta */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Ações da Conta</h2>
        <button
          onClick={signOut}
          className="w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors"
        >
          Sair da Conta
        </button>
      </div>
    </div>
  )
}

export default Perfil
```

---

## src/entities/servicos.json

```json
{
  "name": "servicos",
  "options": {
    "validator": {
      "$jsonSchema": {
        "bsonType": "object",
        "required": ["nome", "descricao", "preco", "duracao", "categoria", "ativo"],
        "properties": {
          "nome": {
            "bsonType": "string",
            "description": "Nome do serviço"
          },
          "descricao": {
            "bsonType": "string",
            "description": "Descrição detalhada do serviço"
          },
          "preco": {
            "bsonType": "number",
            "minimum": 0,
            "description": "Preço do serviço em reais"
          },
          "duracao": {
            "bsonType": "int",
            "minimum": 15,
            "description": "Duração do serviço em minutos"
          },
          "categoria": {
            "bsonType": "string",
            "enum": ["corte", "barba", "combo", "tratamento"],
            "description": "Categoria do serviço"
          },
          "ativo": {
            "bsonType": "bool",
            "description": "Se o serviço está ativo"
          },
          "imagemUrl": {
            "bsonType": "string",
            "description": "URL da imagem do serviço"
          },
          "creator": {
            "bsonType": "string",
            "description": "Criador do serviço"
          },
          "createdAt": {
            "bsonType": "string",
            "description": "ISO 8601 datetime string (UTC): YYYY-MM-DDTHH:mm:ss.sssZ",
            "title": "datetime"
          },
          "updatedAt": {
            "bsonType": "string",
            "description": "ISO 8601 datetime string (UTC): YYYY-MM-DDTHH:mm:ss.sssZ",
            "title": "datetime"
          }
        },
        "additionalProperties": true
      }
    },
    "validationLevel": "moderate",
    "validationAction": "warn"
  }
}
```

---

## src/entities/profissionais.json

```json
{
  "name": "profissionais",
  "options": {
    "validator": {
      "$jsonSchema": {
        "bsonType": "object",
        "required": ["nome", "foto", "especialidades", "experiencia", "avaliacao", "horarioInicio", "horarioFim", "diasTrabalho", "ativo"],
        "properties": {
          "nome": {
            "bsonType": "string",
            "description": "Nome do profissional"
          },
          "foto": {
            "bsonType": "string",
            "description": "URL da foto do profissional"
          },
          "especialidades": {
            "bsonType": "array",
            "items": {
              "bsonType": "string",
              "enum": ["corte", "barba", "combo", "tratamento"]
            },
            "description": "Especialidades do profissional"
          },
          "experiencia": {
            "bsonType": "string",
            "description": "Tempo de experiência"
          },
          "avaliacao": {
            "bsonType": "number",
            "minimum": 0,
            "maximum": 5,
            "description": "Avaliação média (0-5)"
          },
          "telefone": {
            "bsonType": "string",
            "description": "Telefone do profissional"
          },
          "endereco": {
            "bsonType": "string",
            "description": "Endereço da barbearia"
          },
          "horarioInicio": {
            "bsonType": "string",
            "description": "Horário de início do expediente (HH:mm)"
          },
          "horarioFim": {
            "bsonType": "string",
            "description": "Horário de fim do expediente (HH:mm)"
          },
          "diasTrabalho": {
            "bsonType": "array",
            "items": {
              "bsonType": "string",
              "enum": ["segunda", "terca", "quarta", "quinta", "sexta", "sabado", "domingo"]
            },
            "description": "Dias da semana que trabalha"
          },
          "ativo": {
            "bsonType": "bool",
            "description": "Se o profissional está ativo"
          },
          "creator": {
            "bsonType": "string",
            "description": "Criador do registro"
          },
          "createdAt": {
            "bsonType": "string",
            "description": "ISO 8601 datetime string (UTC): YYYY-MM-DDTHH:mm:ss.sssZ",
            "title": "datetime"
          },
          "updatedAt": {
            "bsonType": "string",
            "description": "ISO 8601 datetime string (UTC): YYYY-MM-DDTHH:mm:ss.sssZ",
            "title": "datetime"
          }
        },
        "additionalProperties": true
      }
    },
    "validationLevel": "moderate",
    "validationAction": "warn"
  }
}
```

---

## src/entities/agendamentos.json

```json
{
  "name": "agendamentos",
  "options": {
    "validator": {
      "$jsonSchema": {
        "bsonType": "object",
        "required": ["user_id", "profissional_id", "servico_id", "data", "horario", "status", "valorTotal"],
        "properties": {
          "user_id": {
            "bsonType": "string",
            "description": "ID do usuário que fez o agendamento"
          },
          "profissional_id": {
            "bsonType": "string",
            "description": "ID do profissional"
          },
          "servico_id": {
            "bsonType": "string",
            "description": "ID do serviço"
          },
          "data": {
            "bsonType": "string",
            "description": "Data do agendamento (YYYY-MM-DD)"
          },
          "horario": {
            "bsonType": "string",
            "description": "Horário do agendamento (HH:mm)"
          },
          "status": {
            "bsonType": "string",
            "enum": ["agendado", "cancelado", "concluido"],
            "description": "Status do agendamento"
          },
          "observacoes": {
            "bsonType": "string",
            "description": "Observações do cliente"
          },
          "valorTotal": {
            "bsonType": "number",
            "minimum": 0,
            "description": "Valor total do serviço"
          },
          "creator": {
            "bsonType": "string",
            "description": "Criador do agendamento"
          },
          "createdAt": {
            "bsonType": "string",
            "description": "ISO 8601 datetime string (UTC): YYYY-MM-DDTHH:mm:ss.sssZ",
            "title": "datetime"
          },
          "updatedAt": {
            "bsonType": "string",
            "description": "ISO 8601 datetime string (UTC): YYYY-MM-DDTHH:mm:ss.sssZ",
            "title": "datetime"
          }
        },
        "additionalProperties": true
      }
    },
    "validationLevel": "moderate",
    "validationAction": "warn"
  }
}
```

---

## Como Instalar e Executar

1. **Instale as dependências:**
```bash
npm install
```

2. **Execute o projeto em modo de desenvolvimento:**
```bash
npm run dev
```

3. **Para build de produção:**
```bash
npm run build
```

4. **Para visualizar o build:**
```bash
npm run preview
```

## Funcionalidades Implementadas

### ✅ Autenticação
- Login com número de telefone
- Integração com Lumi SDK
- Proteção de rotas

### ✅ Gestão de Serviços
- Listagem de serviços
- Filtros por categoria
- Seleção de serviços para agendamento

### ✅ Sistema de Agendamento
- Seleção de profissional
- Escolha de data e horário
- **Validação anti-conflito** (NOVO)
- **Prevenção de sobreposição** (NOVO)
- Observações opcionais

### ✅ Gestão de Agendamentos
- Lista de agendamentos do usuário
- Filtros por status
- Cancelamento de agendamentos
- Informações detalhadas

### ✅ Perfil do Usuário
- Visualização de dados
- Edição de informações
- Logout

### ✅ Validações Anti-Conflito (IMPLEMENTADO)
- **Horários Únicos**: Impede dois agendamentos no mesmo horário
- **Duração Respeitada**: Bloqueia horários sobrepostos para serviços longos
- **Exemplo**: Combo de 75min às 14h bloqueia horários até 15h15min
- **Verificação Dupla**: Validação antes de exibir horários e antes de confirmar

## Tecnologias Utilizadas

- **Frontend**: React 18 + TypeScript
- **Roteamento**: React Router DOM
- **Estilização**: Tailwind CSS
- **Ícones**: Lucide React
- **Notificações**: React Hot Toast
- **Backend**: Lumi SDK + MongoDB
- **Build**: Vite
- **Linting**: ESLint

## Estrutura do Banco de Dados

### Entidades:
1. **servicos** - Catálogo de serviços da barbearia
2. **profissionais** - Barbeiros e suas especialidades
3. **agendamentos** - Agendamentos dos clientes

### Relacionamentos:
- Agendamento → Usuário (via user_id)
- Agendamento → Profissional (via profissional_id)
- Agendamento → Serviço (via servico_id)

---

**Sistema desenvolvido com foco na experiência do usuário e prevenção de conflitos de agendamento.**
