"use client";

import React, { useState } from 'react';
import { Play, FileText, Clock, Info, ChevronRight, Video, Download, ExternalLink } from 'lucide-react';


interface Document {
  name: string;
  url: string;
}

interface Tramite {
  id: number;
  title: string;
  description: string;
  videoUrl: string;
  duration: string;
  category: string;
  documents: Document[];
  thumbnail: string;
}

const TramitesPage = () => {
const [selectedVideo, setSelectedVideo] = useState<Tramite | null>(null);

  const [searchTerm, setSearchTerm] = useState('');

const tramites: Tramite[] = [
  {
    id: 1,
    title: "¿Existe el ADN Balístico?",
    description:
      "Explicación sobre el Registro Provincial de Identificación Balística según la Ley 9107/18",
    videoUrl: "/videos/adn-balistico.mp4",
    duration: "1:47",
    category: "Identificación Balística",
    documents: [
      { name: "Ley 9107/18", url: "/documents/ley-9107-18.pdf" },
      { name: "Formulario de Registro", url: "/documents/formulario-registro.pdf" },
    ],
    thumbnail: "/thumbnails/adn-balistico.jpg",
  },
  {
    id: 2,
    title: "Registro de Armas",
    description:
      "Procedimiento completo para el registro de armas de fuego en la provincia de Mendoza",
    videoUrl: "/videos/registro-armas.mp4",
    duration: "3:24",
    category: "Registro de Armas",
    documents: [
      { name: "Formulario RENAR", url: "/documents/formulario-renar.pdf" },
      { name: "Certificado Médico", url: "/documents/certificado-medico.pdf" },
      { name: "Certificado Psicológico", url: "/documents/certificado-psicologico.pdf" },
    ],
    thumbnail: "/thumbnails/registro-armas.jpg",
  },
  {
    id: 3,
    title: "Renovación de Credencial",
    description:
      "Guía paso a paso para renovar la credencial de legítimo usuario de armas de fuego",
    videoUrl: "/videos/renovacion-credencial.mp4",
    duration: "2:15",
    category: "Credenciales",
    documents: [
      { name: "Formulario de Renovación", url: "/documents/formulario-renovacion.pdf" },
      { name: "Comprobante de Pago", url: "/documents/comprobante-pago.pdf" },
    ],
    thumbnail: "/thumbnails/renovacion-credencial.jpg",
  },
  {
    id: 4,
    title: "Transferencia de Armas",
    description: "Procedimiento legal para la transferencia de armas entre particulares",
    videoUrl: "/videos/transferencia-armas.mp4",
    duration: "4:02",
    category: "Transferencias",
    documents: [
      { name: "Boleto de Compraventa", url: "/documents/boleto-compraventa.pdf" },
      { name: "Formulario de Transferencia", url: "/documents/formulario-transferencia.pdf" },
    ],
    thumbnail: "/thumbnails/transferencia-armas.jpg",
  },
  {
    id: 5,
    title: "Chalecos Antibalas",
    description:
      "Regulaciones y trámites relacionados con chalecos antibalas y elementos de protección",
    videoUrl: "/videos/chalecos-antibalas.mp4",
    duration: "2:33",
    category: "Protección Personal",
    documents: [
      { name: "Solicitud de Autorización", url: "/documents/solicitud-autorizacion.pdf" },
      { name: "Certificado de Necesidad", url: "/documents/certificado-necesidad.pdf" },
    ],
    thumbnail: "/thumbnails/chalecos-antibalas.jpg",
  },
  {
    id: 6,
    title: "Juegos de Esposas",
    description:
      "Normativas y procedimientos para la adquisición y uso de esposas reglamentarias",
    videoUrl: "/videos/juegos-esposas.mp4",
    duration: "1:58",
    category: "Equipamiento Policial",
    documents: [
      { name: "Formulario de Solicitud", url: "/documents/formulario-solicitud.pdf" },
      { name: "Certificado Laboral", url: "/documents/certificado-laboral.pdf" },
    ],
    thumbnail: "/thumbnails/juegos-esposas.jpg",
  },
];

  const categories = [...new Set(tramites.map(t => t.category))];
  
  const filteredTramites = tramites.filter(tramite => 
    tramite.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tramite.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tramite.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">División Arsenales</h1>
                <p className="text-gray-500">Sistema Informático</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">GC</span>
              </div>
              <span className="text-gray-700 font-medium">GCALDERON</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Guía de Trámites</h2>
          <p className="text-gray-600">Videos explicativos y documentación para realizar trámites en División Arsenales</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar trámites..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-10 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Info className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <span key={category} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                {category}
              </span>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredTramites.map(tramite => (
            <div key={tramite.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              {/* Video Thumbnail */}
              <div className="relative aspect-video bg-gray-900">
                {tramite.thumbnail ? (
                  <img 
                    src={tramite.thumbnail} 
                    alt={tramite.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
  const target = e.target as HTMLImageElement; // ✅ Convertimos a imagen
  target.style.display = 'none';

  if (target.nextSibling instanceof HTMLElement) {
    target.nextSibling.style.display = 'flex';
  }
}}

                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center" style={{display: tramite.thumbnail ? 'none' : 'flex'}}>
                  <div className="text-center text-white">
                    <Video className="w-12 h-12 mx-auto mb-2 opacity-80" />
                    <p className="text-lg font-semibold">{tramite.title}</p>
                  </div>
                </div>
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    onClick={() => setSelectedVideo(tramite)}
                    className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all transform hover:scale-105"
                  >
                    <Play className="w-6 h-6 text-gray-800 ml-1" />
                  </button>
                </div>
                
                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  {tramite.duration}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                    {tramite.category}
                  </span>
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2">{tramite.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{tramite.description}</p>
                
                {/* Documents */}
                <div className="space-y-2 mb-4">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Documentos requeridos:</p>
                  {tramite.documents.map((doc, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-600">
                      <FileText className="w-3 h-3 mr-2 text-gray-400" />
                      <span className="flex-1">{doc.name}</span>
                      <a 
                        href={doc.url} 
                        download
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        <Download className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <button
                  onClick={() => setSelectedVideo(tramite)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center"
                >
                  Ver Video Explicativo
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Enlaces de Interés</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="#" className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <ExternalLink className="w-5 h-5 text-blue-600 mr-3" />
              <span className="text-sm font-medium text-gray-700">RENAR</span>
            </a>
            <a href="#" className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <ExternalLink className="w-5 h-5 text-blue-600 mr-3" />
              <span className="text-sm font-medium text-gray-700">Ley 9107/18</span>
            </a>
            <a href="#" className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <ExternalLink className="w-5 h-5 text-blue-600 mr-3" />
              <span className="text-sm font-medium text-gray-700">Formularios</span>
            </a>
            <a href="#" className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <ExternalLink className="w-5 h-5 text-blue-600 mr-3" />
              <span className="text-sm font-medium text-gray-700">Contacto</span>
            </a>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">{selectedVideo.title}</h3>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>
              <p className="text-gray-600 mt-1">{selectedVideo.description}</p>
            </div>
            
            <div className="aspect-video bg-gray-900 relative">
              <video 
                controls 
                className="w-full h-full"
                poster={selectedVideo.thumbnail}
              >
                <source src={selectedVideo.videoUrl} type="video/mp4" />
                <p className="text-center text-white p-8">
                  Tu navegador no soporta el elemento de video. 
                  <a href={selectedVideo.videoUrl} className="text-blue-400 underline ml-2">
                    Descargar video
                  </a>
                </p>
              </video>
            </div>
            
            <div className="p-6">
              <div className="flex flex-wrap gap-4">
              {selectedVideo.documents.map((doc: Document, index: number) => (
  <button
    key={index}
    className="flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
  >
    <Download className="w-4 h-4 mr-2" />
    Descargar {doc.name}
  </button>
))}

              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TramitesPage;