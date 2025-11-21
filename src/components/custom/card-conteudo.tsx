"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Calculator, 
  BookOpen, 
  Microscope, 
  Globe, 
  Palette, 
  Music, 
  Sparkles, 
  Heart,
  LucideIcon
} from "lucide-react"

interface CardConteudoProps {
  titulo: string
  descricao: string
  iconName: string
  categoria: string
  idade: string
  corGradiente: string
}

const iconMap: Record<string, LucideIcon> = {
  Calculator,
  BookOpen,
  Microscope,
  Globe,
  Palette,
  Music,
  Sparkles,
  Heart
}

export function CardConteudo({ 
  titulo, 
  descricao, 
  iconName, 
  categoria, 
  idade,
  corGradiente 
}: CardConteudoProps) {
  const Icon = iconMap[iconName] || BookOpen

  return (
    <Card className={`${corGradiente} border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="bg-white rounded-full p-3 shadow-md">
            <Icon className="w-8 h-8 text-purple-600" />
          </div>
          <div className="flex flex-col gap-1">
            <Badge variant="secondary" className="bg-white/90 text-xs">
              {idade}
            </Badge>
            <Badge variant="outline" className="bg-white/70 border-white text-xs">
              {categoria}
            </Badge>
          </div>
        </div>
        <CardTitle className="text-xl text-white mt-3 drop-shadow-md">
          {titulo}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-white/90 font-medium">
          {descricao}
        </CardDescription>
      </CardContent>
    </Card>
  )
}
