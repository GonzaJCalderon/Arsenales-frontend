"use client";

import React, { useState } from "react";
import {
  Shield,
  Hash,
  Calendar,
  FileText,
  Eye,
  X,
  Download,
  FileSpreadsheet,
} from "lucide-react";

interface FormChaleco {
  serie: string;
  marca: string;
  nivel: string;
  talle: string;
  genero: "Masculino" | "Femenino";
  fechaFabricacion: string;
  fechaIngreso: string;
  caducidad: string;
  estado: string;
  detalles: string;
}

const niveles = ["RB0", "RB1", "RB2", "RB3", "RB4", "RB5", "RBE", "Otros"];
const talles = ["XS", "S", "M", "L", "XL", "XXL", "Otro"];
const estados = ["Nuevo", "Asignado", "Mantenimiento", "Baja", "Caducado"];

const RegistroChalecosAntibalas = () => {
  const [formData, setFormData] = useState<FormChaleco>({
    serie: "",
    marca: "",
    nivel: "",
    talle: "",
    genero: "Masculino",
    fechaFabricacion: "",
    fechaIngreso: new Date().toISOString().split("T")[0],
    caducidad: "",
    estado: "",
    detalles: "",
  });

  const [showHistorial, setShowHistorial] = useState(false);

  const handleChange = (field: keyof FormChaleco, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleReset = () => {
    setFormData({
      serie: "",
      marca: "",
      nivel: "",
      talle: "",
      genero: "Masculino",
      fechaFabricacion: "",
      fechaIngreso: new Date().toISOString().split("T")[0],
      caducidad: "",
      estado: "",
      detalles: "",
    });
  };

  const handleSubmit = () => {
    console.log("Formulario enviado:", formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      {/* Header */}
      <div className="bg-white shadow-md border-b-4 border-blue-600 mb-6 rounded-t-md">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center gap-4">
          <Shield className="w-10 h-10 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Sistema de Arsenales</h1>
            <p className="text-sm text-gray-600">Policía de Mendoza - 23 de Septiembre de 2025</p>
          </div>
        </div>
      </div>

      {/* Título */}
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-t-lg shadow-md">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Shield className="w-5 h-5" />
            REGISTRO DE CHALECOS ANTIBALAS
          </h2>
        </div>

        {/* Formulario */}
        <div className="bg-white rounded-b-lg border border-gray-200 shadow-md p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Serie */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-blue-50 px-3 py-2 rounded-lg border">
                <Hash className="w-4 h-4 text-blue-600" />
                Serie n°:
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.serie}
                  onChange={(e) => handleChange("serie", e.target.value)}
                  placeholder="buscar por serie"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <button
                  onClick={() => setShowHistorial(true)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-600 hover:text-blue-800"
                  title="Ver historial"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Nivel */}
            <div className="space-y-2">
              <label className="label-style">Nivel:</label>
              <select
                value={formData.nivel}
                onChange={(e) => handleChange("nivel", e.target.value)}
                className="input-style"
              >
                <option value="">.....</option>
                {niveles.map((nivel) => (
                  <option key={nivel}>{nivel}</option>
                ))}
              </select>
            </div>

            {/* Marca */}
            <div className="space-y-2">
              <label className="label-style">Marca:</label>
              <input
                type="text"
                value={formData.marca}
                onChange={(e) => handleChange("marca", e.target.value)}
                placeholder="marca"
                className="input-style"
              />
            </div>

            {/* Talle */}
            <div className="space-y-2">
              <label className="label-style">Talle:</label>
              <select
                value={formData.talle}
                onChange={(e) => handleChange("talle", e.target.value)}
                className="input-style"
              >
                <option value="">.....</option>
                {talles.map((talle) => (
                  <option key={talle}>{talle}</option>
                ))}
              </select>
            </div>

            {/* Género */}
            <div className="space-y-2">
              <label className="label-style">Género:</label>
              <div className="flex gap-4 px-3 py-2 border border-gray-300 rounded-lg bg-white">
                {["Masculino", "Femenino"].map((g) => (
                  <label key={g} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="genero"
                      value={g}
                      checked={formData.genero === g}
                      onChange={(e) => handleChange("genero", e.target.value)}
                    />
                    <span className="text-sm font-medium">{g}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Fecha Fabricación */}
            <div className="space-y-2">
              <label className="label-style">
                <Calendar className="w-4 h-4 text-blue-600" />
                Fecha de Fabricación:
              </label>
              <input
                type="date"
                value={formData.fechaFabricacion}
                onChange={(e) => handleChange("fechaFabricacion", e.target.value)}
                className="input-style"
              />
            </div>

            {/* Fecha Ingreso */}
            <div className="space-y-2">
              <label className="label-style">
                <Calendar className="w-4 h-4 text-blue-600" />
                Fecha de Ingreso:
              </label>
              <input
                type="date"
                value={formData.fechaIngreso}
                onChange={(e) => handleChange("fechaIngreso", e.target.value)}
                className="input-style"
              />
            </div>

            {/* Caducidad */}
            <div className="space-y-2">
              <label className="label-style">
                <Calendar className="w-4 h-4 text-blue-600" />
                Caducidad:
              </label>
              <input
                type="date"
                value={formData.caducidad}
                onChange={(e) => handleChange("caducidad", e.target.value)}
                className="input-style"
              />
            </div>

            {/* Estado */}
            <div className="space-y-2">
              <label className="label-style">Estado:</label>
              <select
                value={formData.estado}
                onChange={(e) => handleChange("estado", e.target.value)}
                className="input-style"
              >
                <option value="">.....</option>
                {estados.map((estado) => (
                  <option key={estado}>{estado}</option>
                ))}
              </select>
            </div>

            {/* Detalles */}
            <div className="space-y-2 md:col-span-2 lg:col-span-3">
              <label className="label-style">Detalles:</label>
              <textarea
                rows={3}
                value={formData.detalles}
                onChange={(e) => handleChange("detalles", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-y focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="detalle de los cambios de estado"
              />
            </div>
          </div>

          {/* Botones */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handleSubmit}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Registrar Chaleco
            </button>
            <button
              onClick={handleReset}
              className="flex-1 bg-slate-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-700 transition-colors shadow-md hover:shadow-lg"
            >
              Limpiar Formulario
            </button>
          </div>
        </div>

        {showHistorial && (
  <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-lg w-full max-w-6xl shadow-lg overflow-hidden">
      {/* Header modal */}
      <div className="flex justify-between items-center bg-green-700 text-white px-6 py-4">
        <h2 className="text-xl font-bold">HISTORIAL COMPLETO DEL CHALECO ANTIBALA</h2>
        <button
          onClick={() => setShowHistorial(false)}
          className="hover:text-red-300 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Contenido */}
      <div className="p-6">
        {/* Controles superiores */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          {/* Export */}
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

          {/* Filtros */}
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
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-700">Fecha</th>
                <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-700">Marca</th>
                <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-700">Serie</th>
                <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-700">Estado</th>
                <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-700">Observaciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} className="text-center py-10 text-gray-500 font-medium">
                  NINGÚN DATO DISPONIBLE EN ESTA TABLA
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer tabla */}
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

      
    </div>
  );
};

// Reutilizable
const labelStyle =
  "flex items-center gap-2 text-sm font-medium text-gray-700 bg-blue-50 px-3 py-2 rounded-lg border";
const inputStyle =
  "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-colors";

export default RegistroChalecosAntibalas;
