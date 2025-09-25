'use client'

import { useState } from 'react'
import { Search, Shield } from 'lucide-react'

interface RegistroResult {
  id: number
  serie: string
  marca: string
  modelo: string
  calibre: string
  estado: string
  fechaRegistro: string
  propietario: string
}

export default function Ley9107Page() {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState<RegistroResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async () => {
    if (!searchTerm.trim()) return

    setIsLoading(true)
    setHasSearched(true)

    try {
      setTimeout(() => {
        if (searchTerm.toLowerCase().includes('123')) {
          setSearchResults([
            {
              id: 1,
              serie: searchTerm,
              marca: 'Glock',
              modelo: 'G19',
              calibre: '9mm',
              estado: 'Activo',
              fechaRegistro: '15/03/2023',
              propietario: 'Juan Pérez'
            }
          ])
        } else {
          setSearchResults([])
        }
        setIsLoading(false)
      }, 1000)
    } catch (error) {
      console.error('Error en la búsqueda:', error)
      setIsLoading(false)
    }
  }

  const handleDiscard = () => {
    setSearchTerm('')
    setSearchResults([])
    setHasSearched(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Encabezado institucional */}
        <div className="mb-6 bg-white rounded-xl shadow border p-6 flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
            <Shield className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Consulta de Registro</h1>
            <p className="text-sm text-purple-600 font-medium">
              Provincial de Identificación Balística – Ley 9107/18
            </p>

          </div>
        </div>

        {/* Sección de búsqueda */}
        <div className="bg-white rounded-xl shadow border p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Consulta por número de serie</h2>

          <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ingrese el N° de serie o número fabril completo"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-lg"
            />

            <div className="flex space-x-2">
              <button
                onClick={handleSearch}
                disabled={isLoading || !searchTerm.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium px-6 py-3 rounded-lg transition-colors duration-200 flex items-center space-x-2"
              >
                <Search className="w-5 h-5" />
                <span>{isLoading ? 'BUSCANDO...' : 'BUSCAR'}</span>
              </button>

              <button
                onClick={handleDiscard}
                className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-lg transition-colors duration-200"
              >
                DESCARTAR
              </button>
            </div>
          </div>
        </div>

        {/* Resultado encontrado */}
        {searchResults.length > 0 && (
          <div className="bg-white rounded-xl shadow border p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Información del Armamento</h3>

            {searchResults.map((registro) => (
              <div key={registro.id} className="grid md:grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="text-gray-500">Serie</p>
                  <p className="text-gray-900 font-semibold">{registro.serie}</p>
                </div>
                <div>
                  <p className="text-gray-500">Marca</p>
                  <p className="text-gray-900">{registro.marca}</p>
                </div>
                <div>
                  <p className="text-gray-500">Modelo</p>
                  <p className="text-gray-900">{registro.modelo}</p>
                </div>
                <div>
                  <p className="text-gray-500">Calibre</p>
                  <p className="text-gray-900">{registro.calibre}</p>
                </div>
                <div>
                  <p className="text-gray-500">Estado</p>
                  <span className={`inline-block px-3 py-1 text-sm rounded-full font-medium ${
                    registro.estado === 'Activo'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {registro.estado}
                  </span>
                </div>
                <div>
                  <p className="text-gray-500">Fecha de Registro</p>
                  <p className="text-gray-900">{registro.fechaRegistro}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-gray-500">Propietario Registrado</p>
                  <p className="text-gray-900">{registro.propietario}</p>
                </div>
              </div>
            ))}

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start space-x-2">
                <Shield className="w-5 h-5 text-blue-600 mt-1" />
                <div>
                  <p className="font-medium text-blue-900">Información oficial</p>
                  <p className="text-sm text-blue-700">
                    Esta información corresponde al Registro Provincial de Identificación Balística
                    según la Ley 9107/18 de la Provincia de Mendoza.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Estado sin resultados */}
        {hasSearched && searchResults.length === 0 && !isLoading && (
          <div className="bg-white rounded-xl shadow border p-6 text-center">
            <Search className="w-8 h-8 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron registros</h3>
            <p className="text-gray-500 mb-4">
              No hay armamento registrado con la serie <strong>"{searchTerm}"</strong>
            </p>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
              <strong>Importante:</strong> Verificá que el número de serie esté completo y bien escrito.
            </div>
          </div>
        )}

        {/* Estado de carga */}
        {isLoading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center space-x-2">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <span className="text-gray-600">Consultando registro balístico...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
