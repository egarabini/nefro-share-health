import { useState } from 'react'
import { FaRobot, FaMicrophone, FaServer, FaShieldAlt, FaChartLine, FaHospital } from 'react-icons/fa'

function App() {
  const [isHovered, setIsHovered] = useState<number | null>(null)

  const features = [
    {
      icon: <FaRobot className="w-8 h-8" />,
      title: "Agente de IA Especializado",
      description: "8 SKILLS clínicos em nefrologia com SLM (Llama 3.2) e RAG",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FaMicrophone className="w-8 h-8" />,
      title: "Transcrição por Voz",
      description: "Whisper AI - reduza 40% do tempo em registros clínicos",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <FaServer className="w-8 h-8" />,
      title: "Interoperabilidade Total",
      description: "Exportação FHIR R4 e integração RNDS completa",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <FaShieldAlt className="w-8 h-8" />,
      title: "SSO Corporativo",
      description: "Keycloak com 4 perfis RBAC completos",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: <FaChartLine className="w-8 h-8" />,
      title: "Dashboard Inteligente",
      description: "25 pacientes com alertas e gráficos de evolução",
      color: "from-indigo-500 to-blue-500"
    },
    {
      icon: <FaHospital className="w-8 h-8" />,
      title: "Gestão Completa DRC",
      description: "KDIGO 2024, TFG CKD-EPI, prescrições e protocolos",
      color: "from-teal-500 to-cyan-500"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <FaHospital className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
                Nefro Share Health
              </span>
            </div>
            <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all">
              Solicitar Demo
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-6">
            🚀 Versão 2.0 - Agora com IA Generativa
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Gestão Inteligente de
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
              Pacientes Renais
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
            Plataforma revolucionária para equipes de nefrologia, potencializada por IA,
            com transcrição por voz e integração total com RNDS/FHIR
          </p>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div>
              <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">40%</div>
              <div className="text-gray-600 mt-2">Redução em tempo</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">8</div>
              <div className="text-gray-600 mt-2">SKILLS de IA</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">100%</div>
              <div className="text-gray-600 mt-2">Conformidade RNDS</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">25</div>
              <div className="text-gray-600 mt-2">Pacientes/equipe</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Recursos Principais</h2>
            <p className="text-xl text-gray-600">Tecnologia de ponta para otimizar o cuidado nefrológico</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                onMouseEnter={() => setIsHovered(index)}
                onMouseLeave={() => setIsHovered(null)}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 cursor-pointer transform hover:-translate-y-2"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center text-white mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-2">&copy; 2025 Nefro Share Health V2</p>
          <p className="text-sm">Desenvolvido com ❤️ para equipes de nefrologia | Versão 2.0.0</p>
        </div>
      </footer>
    </div>
  )
}

export default App
