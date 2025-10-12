'use client'

import { useState, useEffect } from 'react'
import { CheckCircle, Download, Users, BookOpen, Gift, ArrowRight, Star, Send } from 'lucide-react'

interface UserData {
  name: string
  email: string
  courseName: string
  purchaseDate: string
  bonusDownloaded: boolean
  communityAccessed: boolean
  channelAccessed: boolean
}

export default function WelcomePage() {
  const [userData, setUserData] = useState<UserData>({
    name: 'João Silva',
    email: 'joao@email.com',
    courseName: 'Os 10 Erros Fatais na Redação e Template de Alta Performance',
    purchaseDate: '', // Inicializar vazio para evitar hidratação
    bonusDownloaded: false,
    communityAccessed: false,
    channelAccessed: false
  })

  const [showConfetti, setShowConfetti] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    
    // Carregar dados do Local Storage
    const savedData = localStorage.getItem('courseUserData')
    if (savedData) {
      setUserData(JSON.parse(savedData))
    } else {
      // Definir data apenas no cliente para evitar erro de hidratação
      const initialData = {
        name: 'João Silva',
        email: 'joao@email.com',
        courseName: 'Os 10 Erros Fatais na Redação e Template de Alta Performance',
        purchaseDate: new Date().toLocaleDateString('pt-BR'),
        bonusDownloaded: false,
        communityAccessed: false,
        channelAccessed: false
      }
      setUserData(initialData)
      localStorage.setItem('courseUserData', JSON.stringify(initialData))
    }

    // Animação de confetti
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
  }, [])

  const handleBonusDownload = () => {
    const updatedData = { ...userData, bonusDownloaded: true }
    setUserData(updatedData)
    localStorage.setItem('courseUserData', JSON.stringify(updatedData))
    
    // Redirecionar para o Google Drive
    window.open('https://drive.google.com/drive/folders/19y8yOSGoq44-FOKbM8d8DD6H3WD4IQKs?usp=sharing', '_blank')
  }

  const handleCommunityAccess = () => {
    const updatedData = { ...userData, communityAccessed: true }
    setUserData(updatedData)
    localStorage.setItem('courseUserData', JSON.stringify(updatedData))
    
    // Redirecionar para o WhatsApp
    window.open('https://chat.whatsapp.com/BQDO8f9nZviFtOUxMjN0g4?mode=ems_copy_t', '_blank')
  }

  const handleChannelAccess = () => {
    const updatedData = { ...userData, channelAccessed: true }
    setUserData(updatedData)
    localStorage.setItem('courseUserData', JSON.stringify(updatedData))
    
    // Redirecionar para o canal do Telegram
    window.open('https://t.me/+n3a8neNWWWw0NWYx', '_blank')
  }

  // Renderizar loading até o cliente estar pronto
  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mb-6 shadow-2xl animate-pulse">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <p className="text-xl text-gray-600">Carregando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="absolute top-10 left-1/4 animate-bounce">🎉</div>
          <div className="absolute top-20 right-1/4 animate-bounce delay-100">🎊</div>
          <div className="absolute top-16 left-1/2 animate-bounce delay-200">✨</div>
          <div className="absolute top-12 right-1/3 animate-bounce delay-300">🎈</div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header de Boas-vindas */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mb-6 shadow-2xl">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Parabéns! 🎉
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-6">
            Sua compra foi confirmada com sucesso!
          </p>
          
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
            <div className="flex items-center justify-center mb-4">
              <Star className="w-6 h-6 text-yellow-500 mr-2" />
              <span className="text-lg font-semibold text-gray-800">Acesso Liberado</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 lasy-highlight">
              Os 10 Erros Fatais na Redação / Template de Alta Performance
            </h2>
            <p className="text-gray-600">
              Compra realizada em {userData.purchaseDate}
            </p>
          </div>
        </div>

        {/* Seção de Ações Principais */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Download de Bônus */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-4">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Material Bônus</h3>
            </div>
            
            <p className="text-gray-600 mb-6">
              Baixe agora seus materiais exclusivos
            </p>
            
            <button
              onClick={handleBonusDownload}
              disabled={userData.bonusDownloaded}
              className={`w-full flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                userData.bonusDownloaded
                  ? 'bg-green-100 text-green-700 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 hover:scale-105 shadow-lg'
              }`}
            >
              {userData.bonusDownloaded ? (
                <>
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Material Acessado
                </>
              ) : (
                <>
                  <Download className="w-5 h-5 mr-2" />
                  Baixar Meu BÔNUS
                </>
              )}
            </button>
          </div>

          {/* Acesso à Comunidade */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mr-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Comunidade Exclusiva</h3>
            </div>
            
            <p className="text-gray-600 mb-6">
              Junte-se à nossa comunidade no WhatsApp e conecte-se com outros alunos.
            </p>
            
            <button
              onClick={handleCommunityAccess}
              className={`w-full flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                userData.communityAccessed
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600 hover:scale-105 shadow-lg'
              }`}
            >
              {userData.communityAccessed ? (
                <>
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Já Acessou
                </>
              ) : (
                <>
                  <Users className="w-5 h-5 mr-2" />
                  Acessar Comunidade
                </>
              )}
            </button>
          </div>
        </div>

        {/* Botão Acessar Canal do Telegram */}
        <div className="mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mr-4">
                <Send className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Canal do Telegram</h3>
            </div>
            
            <p className="text-gray-600 mb-6 text-center">
              Acesse nosso canal do Telegram com conteúdos exclusivos e dicas especiais para você.
            </p>
            
            <button
              onClick={handleChannelAccess}
              className={`w-full flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                userData.channelAccessed
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600 hover:scale-105 shadow-lg'
              }`}
            >
              {userData.channelAccessed ? (
                <>
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Canal Acessado
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  Acessar Canal
                </>
              )}
            </button>
          </div>
        </div>

        {/* Informações de Suporte */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100 text-center">
          <h4 className="text-xl font-bold text-gray-900 mb-4">
            Precisa de Ajuda?
          </h4>
          <p className="text-gray-600 mb-6">
            Nossa equipe de suporte está sempre disponível para ajudar você em sua jornada de aprendizado.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:Ajuda@focanovestibular.com.br"
              className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors duration-300"
            >
              📧 Ajuda@focanovestibular.com.br
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500">
          <p>
            Obrigado por confiar em nós! Desejamos muito sucesso em sua jornada de aprendizado. 🚀
          </p>
        </div>
      </div>
    </div>
  )
}