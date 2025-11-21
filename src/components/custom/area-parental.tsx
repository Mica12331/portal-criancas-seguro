"use client"

import { Shield, Lock, Clock, Eye, Settings, BarChart3 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function AreaParental() {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-full p-3 shadow-lg">
          <Shield className="w-8 h-8 text-white" />
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-white">
            Controlo Parental
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm">
            Segurança e supervisão total
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <Card className="border-2 border-blue-200 dark:border-blue-800">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-600" />
              <CardTitle className="text-lg">Filtros Ativos</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2">
              <Badge className="bg-green-500 hover:bg-green-600 justify-center">
                ✓ Conteúdo Português PT
              </Badge>
              <Badge className="bg-green-500 hover:bg-green-600 justify-center">
                ✓ Idade Apropriada
              </Badge>
              <Badge className="bg-green-500 hover:bg-green-600 justify-center">
                ✓ Sem Publicidade
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-800">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-purple-600" />
              <CardTitle className="text-lg">Tempo de Uso</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <p className="text-3xl font-bold text-purple-600">2h 15m</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Hoje (limite: 3h)
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-orange-200 dark:border-orange-800">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-orange-600" />
              <CardTitle className="text-lg">Atividade</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <p className="text-3xl font-bold text-orange-600">12</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Conteúdos acedidos hoje
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold shadow-lg">
          <Settings className="w-4 h-4 mr-2" />
          Configurar Restrições
        </Button>
        <Button className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold shadow-lg">
          <BarChart3 className="w-4 h-4 mr-2" />
          Ver Relatório Completo
        </Button>
      </div>

      <div className="mt-6 p-4 bg-green-100 dark:bg-green-900/30 rounded-lg border-2 border-green-300 dark:border-green-700">
        <p className="text-sm text-green-800 dark:text-green-300 font-medium text-center">
          ✓ Todos os conteúdos são verificados e aprovados para Português Europeu
        </p>
      </div>
    </div>
  )
}
