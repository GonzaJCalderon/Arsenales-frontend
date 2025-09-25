'use client';

import { useState, useEffect } from 'react';
import { Pencil, Ban, FileSpreadsheet, FileText } from 'lucide-react';

interface Usuario {
  dni: string;
  apellidos: string;
  nombres: string;
  jerarquia: string;
  destino: string;
  nivel: string;
  control: string;
  titulo: string;
}

const mockUsuarios: Usuario[] = Array.from({ length: 100 }).map((_, i) => ({
  dni: `${25000000 + i * 123}`,
  apellidos: `APELLIDO ${i + 1}`,
  nombres: `Nombre ${i + 1}`,
  jerarquia: `AUXILIAR ${i % 3 + 1}RO`,
  destino: i % 2 === 0 ? 'DIVISION ARSENALES' : 'DEPARTAMENTO CRIMINALÍSTICO',
  nivel: i % 5 === 0 ? 'ADMIN' : '1',
  control: '1',
  titulo: i % 3 === 0 ? 'Técnico Criminalístico' : 'Operador/a Balístico',
}));

export default function UsuariosPage() {
  const [search, setSearch] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [filtered, setFiltered] = useState<Usuario[]>(mockUsuarios);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      mockUsuarios.filter(
        (u) =>
          u.dni.includes(q) ||
          u.apellidos.toLowerCase().includes(q) ||
          u.nombres.toLowerCase().includes(q)
      )
    );
    setCurrentPage(1);
  }, [search]);

  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 p-6">
      <div className="bg-white border-b-4 border-blue-600 rounded-t-md shadow-md mb-6">
        <div className="px-6 py-5">
          <h1 className="text-2xl font-bold text-blue-700">Control de Usuarios</h1>
        </div>
      </div>

      <div className="bg-white rounded-lg border shadow p-6 max-w-7xl mx-auto">
        {/* Filtros y acciones */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 font-medium shadow">
            ACTUALIZAR USUARIOS
          </button>

          <div className="flex gap-2">
            <button className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded border">
              <FileText className="w-4 h-4" />
              PDF
            </button>
            <button className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded border">
              <FileSpreadsheet className="w-4 h-4" />
              Excel
            </button>
            <label className="text-sm text-gray-600 ml-4">
              Mostrar{' '}
              <select
                value={pageSize}
                onChange={(e) => setPageSize(parseInt(e.target.value))}
                className="border rounded px-2 py-1 text-sm ml-1"
              >
                {[10, 25, 50, 100].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>{' '}
              registros
            </label>
          </div>

          <div className="ml-auto">
            <label className="text-sm text-gray-600 mr-2">Buscar:</label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="DNI, apellido, nombre..."
              className="border px-3 py-1 rounded-lg text-sm"
            />
          </div>
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto">
          <table className="w-full border rounded-md text-sm">
            <thead className="bg-blue-100">
              <tr>
                <th className="p-2 text-left border-b">D.N.I n°</th>
                <th className="p-2 text-left border-b">Apellidos</th>
                <th className="p-2 text-left border-b">Nombres</th>
                <th className="p-2 text-left border-b">Jerarquía</th>
                <th className="p-2 text-left border-b">Destino</th>
                <th className="p-2 text-left border-b">Nivel</th>
                <th className="p-2 text-left border-b">Control</th>
                <th className="p-2 text-left border-b">Título</th>
                <th className="p-2 text-center border-b">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length > 0 ? (
                paginated.map((u, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="p-2 border-b">{u.dni}</td>
                    <td className="p-2 border-b">{u.apellidos}</td>
                    <td className="p-2 border-b">{u.nombres}</td>
                    <td className="p-2 border-b">{u.jerarquia}</td>
                    <td className="p-2 border-b">{u.destino}</td>
                    <td className="p-2 border-b">{u.nivel}</td>
                    <td className="p-2 border-b">{u.control}</td>
                    <td className="p-2 border-b">{u.titulo}</td>
                    <td className="p-2 border-b text-center flex justify-center gap-2">
                      <button className="text-green-600 hover:text-green-800">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-800">
                        <Ban className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="text-center py-6 text-gray-500 font-medium">
                    NINGÚN DATO DISPONIBLE EN ESTA TABLA
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer paginación */}
        <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
          <span>
            Mostrando {filtered.length === 0 ? 0 : (currentPage - 1) * pageSize + 1} a{' '}
            {Math.min(currentPage * pageSize, filtered.length)} de {filtered.length} registros
          </span>

          <div className="flex gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className={`px-3 py-1 border rounded ${
                currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'hover:bg-gray-100'
              }`}
            >
              Anterior
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className={`px-3 py-1 border rounded ${
                currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'hover:bg-gray-100'
              }`}
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
