"use client"

import { NavbarInfantil } from "@/components/custom/navbar-infantil"
import { AreaParental } from "@/components/custom/area-parental"
import { useState } from "react"
import { Baby, Smile, Sparkles, Rocket, BookOpen, GraduationCap } from "lucide-react"
import { CardConteudoAnimado } from "@/components/custom/card-conteudo-animado"

type ModoVisualizacao = "faixa-etaria" | "ano-escolar"

export default function Home() {
  const [modoAtivo, setModoAtivo] = useState<ModoVisualizacao>("faixa-etaria")
  const [abaAtiva, setAbaAtiva] = useState(0)

  // Conteúdos por Faixa Etária
  const faixasEtarias = [
    {
      nome: "3-5 anos",
      icon: Baby,
      cor: "from-pink-400 to-rose-500",
      conteudos: [
        {
          titulo: "Cores e Formas",
          descricao: "Aprende as cores e formas básicas com jogos divertidos",
          iconName: "Palette",
          tipo: "Lúdico",
          corGradiente: "bg-gradient-to-br from-pink-400 to-rose-600"
        },
        {
          titulo: "Primeiras Palavras",
          descricao: "Descobre novas palavras em português com imagens e sons",
          iconName: "MessageCircle",
          tipo: "Educativo",
          corGradiente: "bg-gradient-to-br from-purple-400 to-pink-500"
        },
        {
          titulo: "Canções Infantis",
          descricao: "Canta as canções tradicionais portuguesas",
          iconName: "Music",
          tipo: "Lúdico",
          corGradiente: "bg-gradient-to-br from-yellow-400 to-orange-500"
        },
        {
          titulo: "Animais Amigos",
          descricao: "Conhece os animais e os seus sons",
          iconName: "Dog",
          tipo: "Educativo",
          corGradiente: "bg-gradient-to-br from-green-400 to-emerald-600"
        }
      ]
    },
    {
      nome: "6-8 anos",
      icon: Smile,
      cor: "from-blue-400 to-cyan-500",
      conteudos: [
        {
          titulo: "Matemática Divertida",
          descricao: "Soma, subtração e jogos de números",
          iconName: "Calculator",
          tipo: "Escolar",
          corGradiente: "bg-gradient-to-br from-blue-400 to-blue-600"
        },
        {
          titulo: "Leitura Mágica",
          descricao: "Histórias interativas para aprender a ler",
          iconName: "BookOpen",
          tipo: "Escolar",
          corGradiente: "bg-gradient-to-br from-purple-400 to-indigo-600"
        },
        {
          titulo: "Ciências à Descoberta",
          descricao: "Experiências simples e seguras para fazer em casa",
          iconName: "Microscope",
          tipo: "Educativo",
          corGradiente: "bg-gradient-to-br from-green-400 to-teal-600"
        },
        {
          titulo: "Arte Criativa",
          descricao: "Desenha, pinta e cria obras de arte digitais",
          iconName: "Paintbrush",
          tipo: "Lúdico",
          corGradiente: "bg-gradient-to-br from-pink-400 to-rose-600"
        }
      ]
    },
    {
      nome: "9-11 anos",
      icon: Sparkles,
      cor: "from-purple-400 to-violet-500",
      conteudos: [
        {
          titulo: "Português Avançado",
          descricao: "Gramática, ortografia e composição de textos",
          iconName: "PenTool",
          tipo: "Escolar",
          corGradiente: "bg-gradient-to-br from-green-400 to-emerald-600"
        },
        {
          titulo: "Matemática Desafiante",
          descricao: "Multiplicação, divisão e problemas complexos",
          iconName: "Calculator",
          tipo: "Escolar",
          corGradiente: "bg-gradient-to-br from-blue-500 to-indigo-600"
        },
        {
          titulo: "História de Portugal",
          descricao: "Viaja no tempo e conhece os heróis portugueses",
          iconName: "Castle",
          tipo: "Educativo",
          corGradiente: "bg-gradient-to-br from-orange-400 to-red-500"
        },
        {
          titulo: "Programação Criativa",
          descricao: "Cria os teus primeiros jogos e animações",
          iconName: "Code",
          tipo: "Lúdico",
          corGradiente: "bg-gradient-to-br from-cyan-400 to-blue-600"
        }
      ]
    },
    {
      nome: "12-14 anos",
      icon: Rocket,
      cor: "from-orange-400 to-red-500",
      conteudos: [
        {
          titulo: "Ciências Avançadas",
          descricao: "Física, química e biologia com experiências virtuais",
          iconName: "Atom",
          tipo: "Escolar",
          corGradiente: "bg-gradient-to-br from-purple-500 to-violet-600"
        },
        {
          titulo: "Geografia Mundial",
          descricao: "Explora o mundo e as culturas dos países",
          iconName: "Globe",
          tipo: "Escolar",
          corGradiente: "bg-gradient-to-br from-blue-400 to-cyan-600"
        },
        {
          titulo: "Inglês Interativo",
          descricao: "Aprende inglês com jogos e conversação",
          iconName: "Languages",
          tipo: "Educativo",
          corGradiente: "bg-gradient-to-br from-green-400 to-teal-600"
        },
        {
          titulo: "Projetos Criativos",
          descricao: "Desenvolve projetos de arte, música e tecnologia",
          iconName: "Lightbulb",
          tipo: "Lúdico",
          corGradiente: "bg-gradient-to-br from-yellow-400 to-orange-500"
        }
      ]
    }
  ]

  // Conteúdos por Ano Escolar
  const anosEscolares = [
    {
      nome: "1º Ano",
      icon: BookOpen,
      cor: "from-green-400 to-emerald-500",
      conteudos: [
        {
          titulo: "Alfabeto Português",
          descricao: "Aprende todas as letras e os seus sons",
          iconName: "Type",
          tipo: "Português",
          corGradiente: "bg-gradient-to-br from-green-400 to-emerald-600"
        },
        {
          titulo: "Números até 20",
          descricao: "Conta, soma e subtrai até 20",
          iconName: "Hash",
          tipo: "Matemática",
          corGradiente: "bg-gradient-to-br from-blue-400 to-blue-600"
        },
        {
          titulo: "O Meu Corpo",
          descricao: "Conhece as partes do corpo e os sentidos",
          iconName: "User",
          tipo: "Estudo do Meio",
          corGradiente: "bg-gradient-to-br from-purple-400 to-pink-500"
        },
        {
          titulo: "Expressão Artística",
          descricao: "Desenha, pinta e cria com diferentes materiais",
          iconName: "Palette",
          tipo: "Artes",
          corGradiente: "bg-gradient-to-br from-pink-400 to-rose-600"
        }
      ]
    },
    {
      nome: "2º Ano",
      icon: BookOpen,
      cor: "from-blue-400 to-cyan-500",
      conteudos: [
        {
          titulo: "Leitura e Escrita",
          descricao: "Lê histórias e escreve pequenos textos",
          iconName: "BookOpen",
          tipo: "Português",
          corGradiente: "bg-gradient-to-br from-green-400 to-teal-600"
        },
        {
          titulo: "Números até 100",
          descricao: "Operações com números maiores",
          iconName: "Calculator",
          tipo: "Matemática",
          corGradiente: "bg-gradient-to-br from-blue-500 to-indigo-600"
        },
        {
          titulo: "A Minha Família",
          descricao: "Descobre a história da tua família",
          iconName: "Users",
          tipo: "Estudo do Meio",
          corGradiente: "bg-gradient-to-br from-orange-400 to-red-500"
        },
        {
          titulo: "Música e Movimento",
          descricao: "Canta, dança e toca instrumentos simples",
          iconName: "Music",
          tipo: "Artes",
          corGradiente: "bg-gradient-to-br from-yellow-400 to-orange-500"
        }
      ]
    },
    {
      nome: "3º Ano",
      icon: BookOpen,
      cor: "from-purple-400 to-violet-500",
      conteudos: [
        {
          titulo: "Gramática Portuguesa",
          descricao: "Verbos, nomes e adjetivos",
          iconName: "FileText",
          tipo: "Português",
          corGradiente: "bg-gradient-to-br from-green-500 to-emerald-600"
        },
        {
          titulo: "Multiplicação e Divisão",
          descricao: "Aprende as tabuadas de forma divertida",
          iconName: "X",
          tipo: "Matemática",
          corGradiente: "bg-gradient-to-br from-blue-500 to-cyan-600"
        },
        {
          titulo: "Portugal e as Regiões",
          descricao: "Conhece o mapa de Portugal",
          iconName: "Map",
          tipo: "Estudo do Meio",
          corGradiente: "bg-gradient-to-br from-orange-400 to-red-500"
        },
        {
          titulo: "Teatro e Drama",
          descricao: "Representa histórias e personagens",
          iconName: "Drama",
          tipo: "Artes",
          corGradiente: "bg-gradient-to-br from-purple-400 to-pink-500"
        }
      ]
    },
    {
      nome: "4º Ano",
      icon: BookOpen,
      cor: "from-orange-400 to-red-500",
      conteudos: [
        {
          titulo: "Composição de Textos",
          descricao: "Escreve histórias, cartas e descrições",
          iconName: "PenTool",
          tipo: "Português",
          corGradiente: "bg-gradient-to-br from-green-500 to-teal-600"
        },
        {
          titulo: "Frações e Decimais",
          descricao: "Entende partes de um todo",
          iconName: "Percent",
          tipo: "Matemática",
          corGradiente: "bg-gradient-to-br from-blue-500 to-indigo-600"
        },
        {
          titulo: "História de Portugal",
          descricao: "Desde os Lusitanos até aos Descobrimentos",
          iconName: "Scroll",
          tipo: "Estudo do Meio",
          corGradiente: "bg-gradient-to-br from-orange-500 to-red-600"
        },
        {
          titulo: "Projetos Artísticos",
          descricao: "Cria projetos completos de arte",
          iconName: "Lightbulb",
          tipo: "Artes",
          corGradiente: "bg-gradient-to-br from-pink-500 to-rose-600"
        }
      ]
    },
    {
      nome: "5º Ano",
      icon: GraduationCap,
      cor: "from-cyan-400 to-blue-500",
      conteudos: [
        {
          titulo: "Literatura Portuguesa",
          descricao: "Lê e analisa obras literárias",
          iconName: "BookMarked",
          tipo: "Português",
          corGradiente: "bg-gradient-to-br from-green-500 to-emerald-600"
        },
        {
          titulo: "Álgebra Inicial",
          descricao: "Equações e expressões matemáticas",
          iconName: "FunctionSquare",
          tipo: "Matemática",
          corGradiente: "bg-gradient-to-br from-blue-600 to-indigo-700"
        },
        {
          titulo: "Ciências Naturais",
          descricao: "Biologia, geologia e ecossistemas",
          iconName: "Microscope",
          tipo: "Ciências",
          corGradiente: "bg-gradient-to-br from-green-400 to-teal-600"
        },
        {
          titulo: "História e Geografia",
          descricao: "Portugal e o mundo através dos tempos",
          iconName: "Globe",
          tipo: "Humanidades",
          corGradiente: "bg-gradient-to-br from-orange-400 to-red-500"
        }
      ]
    },
    {
      nome: "6º Ano",
      icon: GraduationCap,
      cor: "from-violet-400 to-purple-500",
      conteudos: [
        {
          titulo: "Análise Literária",
          descricao: "Interpreta textos e escreve ensaios",
          iconName: "BookOpen",
          tipo: "Português",
          corGradiente: "bg-gradient-to-br from-green-600 to-emerald-700"
        },
        {
          titulo: "Geometria Avançada",
          descricao: "Áreas, volumes e teoremas",
          iconName: "Triangle",
          tipo: "Matemática",
          corGradiente: "bg-gradient-to-br from-blue-600 to-cyan-700"
        },
        {
          titulo: "Física e Química",
          descricao: "Experiências e conceitos científicos",
          iconName: "Atom",
          tipo: "Ciências",
          corGradiente: "bg-gradient-to-br from-purple-500 to-violet-600"
        },
        {
          titulo: "Inglês Avançado",
          descricao: "Conversação e gramática inglesa",
          iconName: "Languages",
          tipo: "Línguas",
          corGradiente: "bg-gradient-to-br from-cyan-400 to-blue-600"
        }
      ]
    }
  ]

  const dadosAtivos = modoAtivo === "faixa-etaria" ? faixasEtarias : anosEscolares

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <NavbarInfantil />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section Animado */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent mb-4 animate-bounce-slow">
            🎉 Bem-vindo ao teu Portal Português! 🇵🇹
          </h2>
          <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-300 max-w-3xl mx-auto">
            Escolhe como queres explorar os conteúdos
          </p>
        </div>

        {/* Seletor de Modo */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <button
            onClick={() => {
              setModoAtivo("faixa-etaria")
              setAbaAtiva(0)
            }}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
              modoAtivo === "faixa-etaria"
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-2xl scale-105"
                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-lg hover:shadow-xl"
            }`}
          >
            <Smile className="w-6 h-6" />
            Por Idade
          </button>
          <button
            onClick={() => {
              setModoAtivo("ano-escolar")
              setAbaAtiva(0)
            }}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
              modoAtivo === "ano-escolar"
                ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-2xl scale-105"
                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-lg hover:shadow-xl"
            }`}
          >
            <GraduationCap className="w-6 h-6" />
            Por Ano Escolar
          </button>
        </div>

        {/* Abas Animadas */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex gap-3 min-w-max pb-4">
            {dadosAtivos.map((item, index) => {
              const IconComponent = item.icon
              return (
                <button
                  key={index}
                  onClick={() => setAbaAtiva(index)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 whitespace-nowrap ${
                    abaAtiva === index
                      ? `bg-gradient-to-r ${item.cor} text-white shadow-xl scale-105`
                      : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-md hover:shadow-lg"
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                  {item.nome}
                </button>
              )
            })}
          </div>
        </div>

        {/* Conteúdos da Aba Ativa */}
        <div className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dadosAtivos[abaAtiva].conteudos.map((conteudo, index) => (
              <CardConteudoAnimado 
                key={index} 
                {...conteudo}
                delay={index * 100}
              />
            ))}
          </div>
        </div>

        {/* Área Parental */}
        <section className="mb-8">
          <AreaParental />
        </section>

        {/* Footer Info Animado */}
        <div className="mt-12 text-center p-6 bg-white/50 dark:bg-slate-800/50 rounded-2xl backdrop-blur-sm shadow-xl animate-fade-in">
          <p className="text-slate-700 dark:text-slate-300 font-medium">
            🇵🇹 Portal certificado para Português Europeu | 
            🛡️ Conteúdos verificados e seguros | 
            📚 Alinhado com o currículo nacional português
          </p>
        </div>
      </main>

      <style jsx global>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
