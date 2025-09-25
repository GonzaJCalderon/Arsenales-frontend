"use client";

import React, { useState, useEffect } from "react";
import { XCircle } from "lucide-react";

interface Registro {
  id: number;
  elemento: string;
  serie: string;
  cupi: string;
}

const mockData: Registro[] = Array.from({ length: 100 }).map((_, i) => ({
  id: i + 1,
  elemento: i % 2 === 0 ? "PISTOLA" : "CHALECO",
  serie: `TJX${48000 + i}`,
  cupi: `0000${30000 + i}`,
}));

const CupisListado = () => {
  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredData, setFilteredData] = useState<Registro[]>(mockData);

  useEffect(() => {
    const lower = search.toLowerCase();
    setFilteredData(
      mockData.filter(
        (item) =>
          item.elemento.toLowerCase().includes(lower) ||
          item.serie.toLowerCase().includes(lower) ||
          item.cupi.includes(lower)
      )
    );
    setCurrentPage(1);
  }, [search]);

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const paginated = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      {/* Encabezado */}
      <div className="bg-white shadow-md border-b-4 border-blue-600 mb-6 rounded-t-md">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <h1 className="text-2xl font-bold text-blue-700">
            Listado de C.U.P.I.s
          </h1>
         
        </div>
      </div>

      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow border p-6">
        {/* Filtros */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-700">Mostrar</label>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(parseInt(e.target.value))}
              className="border border-gray-300 rounded-lg px-2 py-1 text-sm"
            >
              {[10, 25, 50, 100].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <span className="text-sm text-gray-700">registros</span>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-700">Buscar:</label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-1 text-sm w-64"
              placeholder="Serie, elemento o CUPI"
            />
          </div>
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-blue-100">
              <tr>
                <th className="text-left p-3 font-semibold text-gray-700 border-b">ID</th>
                <th className="text-left p-3 font-semibold text-gray-700 border-b">Elemento</th>
                <th className="text-left p-3 font-semibold text-gray-700 border-b">Número Fabril / Serie</th>
                <th className="text-left p-3 font-semibold text-gray-700 border-b">C.U.P.I</th>
                <th className="text-center p-3 font-semibold text-gray-700 border-b">Acción</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length > 0 ? (
                paginated.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="p-3 border-b">{item.id}</td>
                    <td className="p-3 border-b">{item.elemento}</td>
                    <td className="p-3 border-b">{item.serie}</td>
                    <td className="p-3 border-b">{item.cupi}</td>
                    <td className="p-3 border-b text-center">
                      <button className="text-red-500 hover:text-red-700">
                        <XCircle className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-8 text-gray-500 font-medium"
                  >
                    NINGÚN DATO DISPONIBLE EN ESTA TABLA
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
          <span>
            Mostrando registros del{" "}
            {filteredData.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}{" "}
            al{" "}
            {Math.min(currentPage * pageSize, filteredData.length)} de un total de{" "}
            {filteredData.length} registros
          </span>

          <div className="flex gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className={`px-4 py-1 border border-gray-300 rounded ${
                currentPage === 1
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Anterior
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className={`px-4 py-1 border border-gray-300 rounded ${
                currentPage === totalPages
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CupisListado;
