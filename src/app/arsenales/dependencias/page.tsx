'use client'

import { useState } from 'react'

// 🔹 Definimos el tipo para cada dependencia
interface Dependencia {
  id: number
  nombre: string
  direccion: string
  elementos: number
}

export default function DependenciasPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState<Dependencia[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = async () => {
    if (!searchTerm.trim()) return
    
    setIsLoading(true)
    try {
      // Aquí irá la llamada al endpoint cuando esté listo
      // const response = await fetch(`/api/dependencias?search=${searchTerm}`)
      // const data = await response.json()
      // setSearchResults(data)

      // Simulación temporal
      setTimeout(() => {
        setSearchResults([
          { id: 1, nombre: 'Comisaría 1ra', direccion: 'San Martín 1234', elementos: 15 },
          { id: 2, nombre: 'Comisaría 5ta', direccion: 'Mitre 567', elementos: 8 },
          { id: 3, nombre: 'División Canes', direccion: 'Belgrano 890', elementos: 3 },
        ])
        setIsLoading(false)
      }, 1000)
    } catch (error) {
      setIsLoading(false)
    }
  }

  const handleDiscard = () => {
    setSearchTerm('')
    setSearchResults([])
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">División Arsenales</h1>
              <p className="text-sm text-gray-500">Sistema Informático</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-sm">GC</span>
            </div>
            <span className="text-gray-700 font-medium">GCALDERON</span>
          </div>
        </div>
      </div>

      <div className="px-6 py-8">
        {/* Título de sección */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Dependencias Policiales</h2>
          <p className="text-gray-600">Buscar elementos asignados a las dependencias policiales</p>
        </div>

        {/* Formulario de búsqueda */}
        <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-700 mb-4">
              EN ESTE FORMULARIO PUEDE BUSCAR ELEMENTOS ASIGNADOS A LAS DEPENDENCIAS POLICIALES
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700 whitespace-nowrap">
              DEPENDENCIA:
            </label>
            
            <div className="flex-1 flex space-x-3">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="palabra clave"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              
              <button
                onClick={handleSearch}
                disabled={isLoading || !searchTerm.trim()}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors duration-200"
              >
                {isLoading ? 'BUSCANDO...' : 'BUSCAR'}
              </button>
              
              <button
                onClick={handleDiscard}
                className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors duration-200"
              >
                DESCARTAR
              </button>
            </div>
          </div>
        </div>

        {/* Resultados de búsqueda */}
        {searchResults.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Resultados encontrados</h3>
            
            <div className="grid gap-4">
              {searchResults.map((dependencia) => (
                <div 
                  key={dependencia.id}
                  className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow duration-200"
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                          <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                        </div>
                        
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900">{dependencia.nombre}</h4>
                          <p className="text-sm text-gray-500">{dependencia.direccion}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {dependencia.elementos} elementos
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200">
                        Ver Detalles
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
    </div>
  )
}
