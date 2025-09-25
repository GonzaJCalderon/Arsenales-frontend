"use client";

import React, { useState } from 'react';
import { Calendar, Shield, FileText, Hash, MapPin, X, Search, Download, FileSpreadsheet, Eye } from 'lucide-react';


interface FormData {
  numeroFabril: string;
  marca: string;
  calibre: string;
  cargadores: number; // ✅ número
  numerado: 'SI' | 'NO';
  fechaAlta: string;
  idBalistico: string;
  tipoArma: string;
  estado: string;
  detalles: string;
}


const RegistroArmamento = () => {

  const [showHistorial, setShowHistorial] = useState(false);
  const [historialData, setHistorialData] = useState([]);
  const [formData, setFormData] = useState<FormData>({
  numeroFabril: '',
  marca: '',
  calibre: '',
  cargadores: 0, // número válido
  numerado: 'SI',
  fechaAlta: new Date().toISOString().split('T')[0],
  idBalistico: '',
  tipoArma: '',
  estado: '',
  detalles: ''
});



  const tiposArma = [
    'Pistola',
    'Escopeta',
    'Aire Comprimido',
    'Carabina',
    'Fusil',
    'Lanza Gas Federal',
    'Miras Telescópicas',
    'Otros',
    'Paintball',
    'Pistola Ametralladora',
    'Revólver',
    'Sable',
    'Subfusil',
    'Taser',
    'Visores'
  ];

  const estadosArma = [
    'Nuevo',
    'Asignación',
    'Toma de Muestra Balística',
    'Instancia Judicial',
    'Devolución',
    'Para Asignar',
    'Fuera de Servicio',
    'Otros'
  ];

  const handleInputChange = (field: keyof FormData, value: string | number) => {
  setFormData(prev => ({
    ...prev,
    [field]: value
  }));
};




const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.preventDefault();
  console.log('Datos del formulario:', formData);
};



  const handleSearchNumeroFabril = () => {
    // Simular búsqueda y mostrar historial
    setHistorialData([
      // Datos de ejemplo - reemplazar con datos reales del endpoint
    ]);
    setShowHistorial(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-md border-b-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center gap-4">
            <Shield className="w-10 h-10 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Sistema de Arsenales</h1>
        
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Título de sección */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-t-lg shadow-md">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Shield className="w-5 h-5" />
            REGISTRO DE ARMAMENTO
          </h2>
        </div>

        {/* Formulario */}
        <div className="bg-white rounded-b-lg border border-gray-200 shadow-md p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Número Fabril */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-blue-50 px-3 py-2 rounded-lg border">
                <Hash className="w-4 h-4 text-blue-600" />
                Número fabril:
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="busque por número fabril"
                  value={formData.numeroFabril}
                  onChange={(e) => handleInputChange('numeroFabril', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
                <button
                  onClick={handleSearchNumeroFabril}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
                  title="Ver historial completo del arma"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tipo de Arma */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-blue-50 px-3 py-2 rounded-lg border">
                <Shield className="w-4 h-4 text-blue-600" />
                Tipo de Arma:
              </label>
              <select
                value={formData.tipoArma}
                onChange={(e) => handleInputChange('tipoArma', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-colors"
              >
                <option value="">Seleccione...</option>
                {tiposArma.map((tipo) => (
                  <option key={tipo} value={tipo}>{tipo}</option>
                ))}
              </select>
            </div>

            {/* Marca */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-blue-50 px-3 py-2 rounded-lg border">
                <FileText className="w-4 h-4 text-blue-600" />
                Marca:
              </label>
              <input
                type="text"
                placeholder="marca"
                value={formData.marca}
                onChange={(e) => handleInputChange('marca', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </div>

            {/* Calibre */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-blue-50 px-3 py-2 rounded-lg border">
                <Hash className="w-4 h-4 text-blue-600" />
                Calibre:
              </label>
              <input
                type="text"
                placeholder="calibre"
                value={formData.calibre}
                onChange={(e) => handleInputChange('calibre', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </div>

            {/* Cargadores */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-blue-50 px-3 py-2 rounded-lg border">
                <Hash className="w-4 h-4 text-blue-600" />
                Cargadores:
              </label>
         <input
  type="number"
  placeholder="cantidad"
  value={formData.cargadores}
  onChange={(e) => handleInputChange('cargadores', parseInt(e.target.value) || 0)} // ✅ número convertido

                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </div>

            {/* Numerado */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-blue-50 px-3 py-2 rounded-lg border">
                <Hash className="w-4 h-4 text-blue-600" />
                Numerado/s?
              </label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="numerado"
                    value="SI"
                    checked={formData.numerado === 'SI'}
                    onChange={(e) => handleInputChange('numerado', e.target.value)}
                    className="mr-2 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="bg-slate-100 px-4 py-2 rounded-lg border font-medium">SI</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="numerado"
                    value="NO"
                    checked={formData.numerado === 'NO'}
                    onChange={(e) => handleInputChange('numerado', e.target.value)}
                    className="mr-2 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="bg-slate-100 px-4 py-2 rounded-lg border font-medium">NO</span>
                </label>
              </div>
            </div>

            {/* Fecha de Alta */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-blue-50 px-3 py-2 rounded-lg border">
                <Calendar className="w-4 h-4 text-blue-600" />
                Fecha de Alta:
              </label>
              <input
                type="date"
                value={formData.fechaAlta}
                onChange={(e) => handleInputChange('fechaAlta', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </div>

            {/* ID Balístico */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-blue-50 px-3 py-2 rounded-lg border">
                <Hash className="w-4 h-4 text-blue-600" />
                ID Balístico:
              </label>
              <input
                type="text"
                placeholder="n° identificación balística"
                value={formData.idBalistico}
                onChange={(e) => handleInputChange('idBalistico', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </div>

            {/* Estado */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-blue-50 px-3 py-2 rounded-lg border">
                <MapPin className="w-4 h-4 text-blue-600" />
                Estado:
              </label>
              <select
                value={formData.estado}
                onChange={(e) => handleInputChange('estado', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-colors"
              >
                <option value="">Seleccione...</option>
                {estadosArma.map((estado) => (
                  <option key={estado} value={estado}>{estado}</option>
                ))}
              </select>
            </div>

            {/* Detalles */}
            <div className="space-y-2 md:col-span-2 lg:col-span-3">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-blue-50 px-3 py-2 rounded-lg border w-fit">
                <FileText className="w-4 h-4 text-blue-600" />
                Detalles:
              </label>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-slate-100 px-4 py-2 rounded-lg text-center text-gray-700 border font-medium">
                  23/09/2025
                </div>
                <div className="md:col-span-3">
                  <textarea
                    placeholder="detalle de los cambios de estado"
                    value={formData.detalles}
                    onChange={(e) => handleInputChange('detalles', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-vertical transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handleSubmit}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <Shield className="w-5 h-5" />
              Registrar Armamento
            </button>
            
            <button
              type="button"
              className="flex-1 bg-slate-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-600 transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              onClick={() => setFormData({
  numeroFabril: '',
  marca: '',
  calibre: '',
  cargadores: 0, // ✅ número correcto
  numerado: 'SI',
  fechaAlta: new Date().toISOString().split('T')[0],
  idBalistico: '',
  tipoArma: '',
  estado: '',
  detalles: ''
})}

            >
              <FileText className="w-5 h-5" />
              Limpiar Formulario
            </button>
          </div>
        </div>

       
      </div>

      {/* Modal Historial Completo del Arma */}
      {showHistorial && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Header del modal */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-4 flex justify-between items-center">
              <h3 className="text-xl font-bold">HISTORIAL COMPLETO DEL ARMA</h3>
              <button
                onClick={() => setShowHistorial(false)}
                className="text-white hover:text-red-200 p-1 rounded hover:bg-red-500 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Contenido del modal */}
            <div className="p-6 overflow-y-auto max-h-[70vh]">
              {/* Controles superiores */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div className="flex gap-2">
                  <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg border hover:bg-gray-200 transition-colors flex items-center gap-2 shadow-sm">
                    <Download className="w-4 h-4" />
                    PDF
                  </button>
                  <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg border hover:bg-gray-200 transition-colors flex items-center gap-2 shadow-sm">
                    <FileSpreadsheet className="w-4 h-4" />
                    Excel
                  </button>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Mostrar</span>
                    <select className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option>10</option>
                      <option>25</option>
                      <option>50</option>
                      <option>100</option>
                    </select>
                    <span className="text-sm text-gray-600">registros</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Buscar:</span>
                    <input
                      type="text"
                      className="border border-gray-300 rounded-lg px-3 py-1 text-sm w-48 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder=""
                    />
                  </div>
                </div>
              </div>

              {/* Tabla */}
              <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                <table className="w-full">
                  <thead>
                    <tr className="bg-purple-100">
                      <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-700">
                        Fecha ▼
                      </th>
                      <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-700">
                        Tipo ♦
                      </th>
                      <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-700">
                        Marca ♦
                      </th>
                      <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-700">
                        Serie ♦
                      </th>
                      <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-700">
                        Estado ♦
                      </th>
                      <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-700">
                        Observaciones
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan={6} className="text-center py-12 text-gray-500 font-medium">
                        NINGÚN DATO DISPONIBLE EN ESTA TABLA
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Footer de la tabla */}
              <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
                <span>Mostrando registros del 0 al 0 de un total de 0 registros</span>
                <div className="flex gap-2">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-400 cursor-not-allowed">
                    Anterior
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-400 cursor-not-allowed">
                    Siguiente
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegistroArmamento;