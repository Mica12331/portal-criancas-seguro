"use client"

import { BookOpen, Gamepad2, Shield, Home, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NavbarInfantil() {
  return (
    <nav className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 p-4 shadow-lg">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-full p-2 shadow-md animate-bounce">
            <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-lg">
            Portal Português Kids
          </h1>
        </div>
        
        <div className="flex gap-2 sm:gap-3 flex-wrap justify-center">
          <Button 
            variant="secondary" 
            className="bg-white hover:bg-yellow-100 text-purple-600 font-semibold transition-all hover:scale-105"
          >
            <Home className="w-4 h-4 mr-2" />
            Início
          </Button>
          <Button 
            variant="secondary"
            className="bg-white hover:bg-blue-100 text-blue-600 font-semibold transition-all hover:scale-105"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Aprender
          </Button>
          <Button 
            variant="secondary"
            className="bg-white hover:bg-green-100 text-green-600 font-semibold transition-all hover:scale-105"
          >
            <Gamepad2 className="w-4 h-4 mr-2" />
            Brincar
          </Button>
          <Button 
            variant="secondary"
            className="bg-white hover:bg-red-100 text-red-600 font-semibold transition-all hover:scale-105"
          >
            <Shield className="w-4 h-4 mr-2" />
            Pais
          </Button>
        </div>
      </div>
    </nav>
  )
}
