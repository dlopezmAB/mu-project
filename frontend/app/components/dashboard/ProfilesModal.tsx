'use client'

import { useState } from 'react';

interface Profile {
  id_landing: string;
  tipo_landing: string;
  fecha_nacimiento: string;
  numero_empleado: string;
  libe_curp: string;
  unidad_operativa: string;
  empresa: string;
  cuenta_maestra: string;
}

interface ProfilesModalProps {
  profiles: Profile[];
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfilesModal({ profiles, isOpen, onClose }: ProfilesModalProps) {
  const [expandedProfiles, setExpandedProfiles] = useState<Set<number>>(new Set());

  if (!isOpen) return null;

  const toggleProfile = (index: number) => {
    const newExpanded = new Set(expandedProfiles);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedProfiles(newExpanded);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header del Modal */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center">
            <span className="text-2xl mr-3 text-vibrant-green">🏢</span>
            <h2 className="text-xl font-bold text-gray-900">PERFILES LABORALES</h2>
            <span className="ml-3 px-3 py-1 bg-vibrant-green text-white text-sm font-bold rounded-full">
              {profiles.length} perfiles
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
          >
            ✕
          </button>
        </div>

        {/* Contenido del Modal */}
        <div className="p-6">
          <div className="space-y-4">
            {profiles.map((profile, index) => {
              const isExpanded = expandedProfiles.has(index);
              
              return (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  {/* Header del Perfil - Siempre Visible */}
                  <div 
                    className="flex items-center justify-between p-4 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => toggleProfile(index)}
                  >
                    <div className="flex items-center space-x-3">
                      <span className={`text-lg transition-transform ${isExpanded ? 'rotate-90' : ''}`}>
                        ▶️
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900">
                        Perfil {index + 1}
                      </h3>
                      <span className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full border">
                        {profile.empresa}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-500">
                        {isExpanded ? 'Colapsar' : 'Expandir'}
                      </span>
                      <span className={`text-lg transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                        🔽
                      </span>
                    </div>
                  </div>

                  {/* Contenido del Perfil - Condicionalmente Visible */}
                  {isExpanded && (
                    <div className="p-4 border-t border-gray-200 bg-white">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <div className="space-y-1">
                          <label className="block text-sm font-medium text-gray-600">Empresa</label>
                          <span className="text-sm text-gray-900 font-medium">{profile.empresa}</span>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-sm font-medium text-gray-600">Número Empleado</label>
                          <span className="text-sm text-gray-900 font-medium">{profile.numero_empleado}</span>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-sm font-medium text-gray-600">Unidad Operativa</label>
                          <span className="text-sm text-gray-900 font-medium">{profile.unidad_operativa}</span>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-sm font-medium text-gray-600">Cuenta</label>
                          <span className="text-sm text-gray-900 font-medium">{profile.cuenta_maestra}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="space-y-1">
                          <label className="block text-sm font-medium text-gray-600">Landing ID</label>
                          <span className="text-sm text-gray-900 font-medium">{profile.id_landing}</span>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-sm font-medium text-gray-600">Tipo Landing</label>
                          <span className="text-sm text-gray-900 font-medium">{profile.tipo_landing}</span>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-sm font-medium text-gray-600">Fecha Nacimiento</label>
                          <span className="text-sm text-gray-900 font-medium">{profile.fecha_nacimiento}</span>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-sm font-medium text-gray-600">Estado</label>
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            ✅ Activo
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer del Modal */}
        <div className="flex justify-end p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="bg-vibrant-green text-white px-6 py-2 rounded-lg font-medium hover:bg-vibrant-green-dark transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
