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

interface ProfileCardProps {
  profiles: Profile[];
  showExpandButton?: boolean;
}

export default function ProfileCard({ profiles, showExpandButton = true }: ProfileCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg border-0 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <span className="text-xl mr-3 text-vibrant-green">🏢</span>
          <h3 className="text-xl font-bold text-gray-900">INFORMACIÓN LABORAL</h3>
          {profiles.length > 1 && (
            <span className="ml-3 px-3 py-1 bg-vibrant-green text-white text-xs font-bold rounded-full">
              {profiles.length} perfiles
            </span>
          )}
        </div>
        {profiles.length > 1 && showExpandButton && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-vibrant-green hover:text-vibrant-green-dark text-sm font-bold"
          >
            {isExpanded ? '▼' : '▶'} Expandir
          </button>
        )}
      </div>

      <div className="space-y-6">
        {profiles.slice(0, (!showExpandButton || isExpanded) ? profiles.length : 1).map((profile, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            {profiles.length > 1 && (
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-gray-700">
                  Perfil {index + 1}
                </h4>
                <span className="text-xs text-gray-500">
                  {profile.empresa}
                </span>
              </div>
            )}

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
        ))}
      </div>
    </div>
  );
} 