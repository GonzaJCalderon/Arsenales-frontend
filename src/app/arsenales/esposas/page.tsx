'use client';
import { useState } from 'react';
import { InformationCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function EsposasForm() {
  const [formData, setFormData] = useState({
    serie: '',
    marca: '',
    tipo: '',
    llave: '',
    estado: '',
    observaciones: '',
  });

  const [historialOpen, setHistorialOpen] = useState(false);
  const [tablaEfectivos, setTablaEfectivos] = useState(false);
  const [tablaDependencias, setTablaDependencias] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleGuardar = () => {
    console.log('Guardar', formData);
    // Agregar lógica de guardado
  };

  const handleDescartar = () => {
    setFormData({
      serie: '',
      marca: '',
      tipo: '',
      llave: '',
      estado: '',
      observaciones: '',
    });
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Juegos de Esposas</h1>
      <p className="text-gray-500 mb-6">Formulario para registrar esposas policiales</p>

      {/* BOTONES DE TABLA */}
      <div className="flex flex-wrap gap-4 mb-6">
        <button
          className="bg-blue-100 text-blue-700 font-medium px-4 py-2 rounded hover:bg-blue-200 transition"
          onClick={() => setTablaEfectivos(true)}
        >
          Esposas Efectivos Policiales
        </button>
        <button
          className="bg-blue-100 text-blue-700 font-medium px-4 py-2 rounded hover:bg-blue-200 transition"
          onClick={() => setTablaDependencias(true)}
        >
          Esposas Dependencias Policiales
        </button>
      </div>

      {/* FORMULARIO */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* SERIE + INFO */}
        <div className="col-span-1">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Serie:</label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Busque n° de serie"
              value={formData.serie}
              onChange={(e) => handleChange('serie', e.target.value)}
              className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button onClick={() => setHistorialOpen(true)} className="text-blue-600 hover:text-blue-800">
              <InformationCircleIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* MARCA */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Marca:</label>
          <input
            type="text"
            placeholder="Marca de las esposas"
            value={formData.marca}
            onChange={(e) => handleChange('marca', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* TIPO */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Tipo:</label>
          <select
            value={formData.tipo}
            onChange={(e) => handleChange('tipo', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-----</option>
            <option value="BISAGRA">BISAGRA</option>
            <option value="CADENA">CADENA</option>
            <option value="OTRO">OTRO</option>
          </select>
        </div>

        {/* LLAVE */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Llave:</label>
          <div className="flex items-center gap-6 mt-2">
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="llave"
                value="SI"
                checked={formData.llave === 'SI'}
                onChange={(e) => handleChange('llave', e.target.value)}
                className="form-radio text-blue-600"
              />
              <span className="ml-2 text-sm">SI</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="llave"
                value="NO"
                checked={formData.llave === 'NO'}
                onChange={(e) => handleChange('llave', e.target.value)}
                className="form-radio text-blue-600"
              />
              <span className="ml-2 text-sm">NO</span>
            </label>
          </div>
        </div>

        {/* ESTADO */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Estado:</label>
          <select
            value={formData.estado}
            onChange={(e) => handleChange('estado', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-----</option>
            <option value="NUEVO">NUEVO</option>
            <option value="ASIGNADO">ASIGNADO</option>
            <option value="DEVOLUCION">DEVOLUCIÓN</option>
            <option value="JUDICIALIZADO">JUDICIALIZADO</option>
            <option value="PARA ASIGNAR">PARA ASIGNAR</option>
            <option value="FUERA DE SERVICIO">FUERA DE SERVICIO</option>
            <option value="OTRO">OTRO</option>
          </select>
        </div>

        {/* OBSERVACIONES */}
        <div className="md:col-span-3">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Observaciones:</label>
          <textarea
            placeholder="¿Algo para agregar?"
            value={formData.observaciones}
            onChange={(e) => handleChange('observaciones', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          ></textarea>
        </div>
      </div>

      {/* BOTONES */}
      <div className="flex justify-between mt-6">
        <button
          onClick={handleDescartar}
          className="bg-gray-100 text-gray-700 px-5 py-2 rounded-md hover:bg-gray-200"
        >
          Descartar
        </button>
        <button
          onClick={handleGuardar}
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700"
        >
          Guardar
        </button>
      </div>

      {/* MODAL HISTORIAL */}
      {historialOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-4xl p-6 rounded-lg shadow-lg relative">
            <button
              onClick={() => setHistorialOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Historial completo del Juego de Esposas
            </h2>
            {/* Aquí iría la tabla del historial */}
            <div className="text-sm text-gray-600">[Tabla aquí]</div>
          </div>
        </div>
      )}
    </div>
  );
}
