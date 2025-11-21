"use client"

import { 
  Calculator, BookOpen, Microscope, Globe, Palette, Music, 
  Sparkles, Heart, MessageCircle, Dog, Paintbrush, PenTool,
  Castle, Code, Atom, Languages, Lightbulb, Type, Hash, User,
  Users, FileText, X, Map, Drama, Percent, Scroll, BookMarked,
  FunctionSquare, Triangle
} from "lucide-react"
import { useState } from "react"

interface CardConteudoAnimadoProps {
  titulo: string
  descricao: string
  iconName: string
  tipo: string
  corGradiente: string
  delay?: number
}

const iconMap: Record<string, any> = {
  Calculator, BookOpen, Microscope, Globe, Palette, Music,
  Sparkles, Heart, MessageCircle, Dog, Paintbrush, PenTool,
  Castle, Code, Atom, Languages, Lightbulb, Type, Hash, User,
  Users, FileText, X, Map, Drama, Percent, Scroll, BookMarked,
  FunctionSquare, Triangle
}

export function CardConteudoAnimado({ 
  titulo, 
  descricao, 
  iconName, 
  tipo, 
  corGradiente,
  delay = 0
}: CardConteudoAnimadoProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isClicked, setIsClicked] = useState(false)
  const IconComponent = iconMap[iconName] || BookOpen

  const handleClick = () => {
    setIsClicked(true)
    setTimeout(() => setIsClicked(false), 600)
  }

  return (
    <div
      className="animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`w-full h-full p-6 rounded-2xl shadow-lg transition-all duration-300 transform ${
          isHovered ? "scale-105 shadow-2xl -rotate-1" : "scale-100"
        } ${
          isClicked ? "scale-95 rotate-2" : ""
        } ${corGradiente} text-white relative overflow-hidden group`}
      >
        {/* Efeito de brilho animado */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        
        {/* Estrelinhas decorativas */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Sparkles className="w-4 h-4 animate-spin-slow" />
        </div>
        <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
          <Sparkles className="w-3 h-3 animate-spin-slow" />
        </div>

        {/* Badge do tipo */}
        <div className="absolute top-3 left-3 bg-white/30 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold">
          {tipo}
        </div>

        {/* Ícone principal com animação */}
        <div className={`flex justify-center mb-4 mt-6 transition-transform duration-300 ${
          isHovered ? "scale-110 rotate-12" : "scale-100"
        } ${
          isClicked ? "scale-125 rotate-180" : ""
        }`}>
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl shadow-lg">
            <IconComponent className="w-12 h-12" />
          </div>
        </div>

        {/* Conteúdo */}
        <h3 className="text-xl font-bold mb-2 drop-shadow-lg">
          {titulo}
        </h3>
        <p className="text-sm text-white/90 leading-relaxed drop-shadow">
          {descricao}
        </p>

        {/* Botão de ação animado */}
        <div className={`mt-4 flex items-center justify-center gap-2 transition-all duration-300 ${
          isHovered ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}>
          <span className="text-sm font-bold">Explorar</span>
          <span className="text-lg animate-bounce-horizontal">→</span>
        </div>

        {/* Efeito de confete ao clicar */}
        {isClicked && (
          <>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="w-2 h-2 bg-yellow-300 rounded-full animate-confetti-1" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="w-2 h-2 bg-pink-300 rounded-full animate-confetti-2" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="w-2 h-2 bg-blue-300 rounded-full animate-confetti-3" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="w-2 h-2 bg-green-300 rounded-full animate-confetti-4" />
            </div>
          </>
        )}
      </button>

      <style jsx>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes bounce-horizontal {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(5px);
          }
        }

        @keyframes confetti-1 {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
          }
          100% {
            transform: translate(-100px, -80px) scale(1);
            opacity: 0;
          }
        }

        @keyframes confetti-2 {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
          }
          100% {
            transform: translate(100px, -80px) scale(1);
            opacity: 0;
          }
        }

        @keyframes confetti-3 {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
          }
          100% {
            transform: translate(-80px, 100px) scale(1);
            opacity: 0;
          }
        }

        @keyframes confetti-4 {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
          }
          100% {
            transform: translate(80px, 100px) scale(1);
            opacity: 0;
          }
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }

        .animate-bounce-horizontal {
          animation: bounce-horizontal 1s ease-in-out infinite;
        }

        .animate-confetti-1 {
          animation: confetti-1 0.6s ease-out forwards;
        }

        .animate-confetti-2 {
          animation: confetti-2 0.6s ease-out forwards;
        }

        .animate-confetti-3 {
          animation: confetti-3 0.6s ease-out forwards;
        }

        .animate-confetti-4 {
          animation: confetti-4 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  )
}
