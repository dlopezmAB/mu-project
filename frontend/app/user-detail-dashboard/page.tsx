'use client'

import { useState } from 'react';
import StatCard from '../components/dashboard/StatCard';
import QuickInfoCard from '../components/dashboard/QuickInfoCard';
import ActivityItem from '../components/dashboard/ActivityItem';
import ProfilesModal from '../components/dashboard/ProfilesModal';

// Datos de ejemplo del usuario
const userData = {
  nombre: "Luis Gustavo Timoteo Victoriano",
  uuid: "ngPAHbEKERZm7P3rMLmK5R",
  email: "albertoliamo@hotmail.com",
  telefono: "+52 686 428 6225",
  fechaNacimiento: "22/06/1999 (25 años)",
  genero: "Masculino",
  nacionalidad: "MEXICANO",
  ultimoLogin: "06/08/2025 06:13",
  curp: "TIVL990622HOCMCS02",
  rfc: "TIVL990622PV1",
  ine: "0470120741104",
  claveElectoral: "TMVCLS99062220H500",
  fechaVigencia: "31/12/2028",
  sessionId: "687ec54d65baca86f2377a00",
  objectId: "666fce2f11e6bdf31138dlaa",
  cognitoId: "5922587f-2eea-4b0b-b33a-51050c65ff0d"
};

// Datos de perfiles laborales (array)
const userProfiles = [
  {
    id_landing: "bimbo",
    tipo_landing: "4m100",
    fecha_nacimiento: "22/06/1999",
    numero_empleado: "10319178",
    libe_curp: "TIVL990622HOCMCS02",
    unidad_operativa: "Bimbo_semanal",
    empresa: "Grupo Bimbo",
    cuenta_maestra: "Grupo Bimbo"
  },
  {
    id_landing: "bimbo_extra",
    tipo_landing: "4m200",
    fecha_nacimiento: "22/06/1999",
    numero_empleado: "10319178",
    libe_curp: "TIVL990622HOCMCS02",
    unidad_operativa: "Bimbo_extra",
    empresa: "Grupo Bimbo",
    cuenta_maestra: "Grupo Bimbo Extra"
  }
];

const activityItems = [
  {
    date: "17/06/2024",
    time: "05:48",
    event: "Primer intento",
    status: "warning" as const
  },
  {
    date: "04/07/2024",
    time: "17:54",
    event: "Segundo intento",
    status: "warning" as const
  },
  {
    date: "18/07/2024",
    time: "15:04",
    event: "Activación exitosa",
    status: "success" as const
  }
];

export default function UserDetailDashboardPage() {
  const [isProfilesModalOpen, setIsProfilesModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-vibrant-green text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white drop-shadow-sm">📊 DASHBOARD DE USUARIO</h1>
              <p className="text-white font-semibold mt-1 drop-shadow-sm">{userData.nombre}</p>
              <p className="text-white font-medium text-sm drop-shadow-sm">ID: {userData.uuid}</p>
            </div>
            <div className="flex space-x-3">
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                ⚙️ Configurar
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                📤 Exportar
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                ✕ Cerrar
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Estadísticas Principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Perfiles Laborales"
            value={`${userProfiles.length}`}
            icon="🏢"
            color="blue"
            subtitle="Activos"
          />
          <StatCard
            title="Días Activo"
            value="415"
            icon="📅"
            color="green"
            subtitle="Desde activación"
          />
          <StatCard
            title="Estado"
            value="Verificado"
            icon="✅"
            color="green"
            subtitle="Cuenta activa"
          />
          <StatCard
            title="Último Acceso"
            value="Hace 2h"
            icon="🕐"
            color="purple"
            subtitle={userData.ultimoLogin}
          />
        </div>

        {/* Contenido en Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Información Personal */}
          <div className="lg:col-span-1">
            <QuickInfoCard title="INFORMACIÓN PERSONAL" icon="👤">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Nombre:</span>
                  <span className="text-sm font-medium">Luis Gustavo</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Apellidos:</span>
                  <span className="text-sm font-medium">Timoteo Victoriano</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Email:</span>
                  <span className="text-sm font-medium text-green-600">✓ {userData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Teléfono:</span>
                  <span className="text-sm font-medium text-green-600">✓ {userData.telefono}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Edad:</span>
                  <span className="text-sm font-medium">25 años</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Nacionalidad:</span>
                  <span className="text-sm font-medium">{userData.nacionalidad}</span>
                </div>
              </div>
            </QuickInfoCard>
          </div>

          {/* Información Laboral */}
          <div className="lg:col-span-1">
            <div 
              onClick={() => setIsProfilesModalOpen(true)}
              className="cursor-pointer hover:shadow-lg transition-shadow"
            >
              <QuickInfoCard title="INFORMACIÓN LABORAL" icon="🏢">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Empresa:</span>
                    <span className="text-sm font-medium">Grupo Bimbo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Número Empleado:</span>
                    <span className="text-sm font-medium">10319178</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Unidad:</span>
                    <span className="text-sm font-medium">Bimbo_semanal</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Perfiles:</span>
                    <span className="text-sm font-medium text-blue-600">{userProfiles.length} activos</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Estado:</span>
                    <span className="text-sm font-medium text-green-600">✓ Activo</span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-center text-vibrant-green text-sm font-medium">
                      Ver todos los perfiles
                    </div>
                  </div>
                </div>
              </QuickInfoCard>
            </div>
          </div>

          {/* Documentos */}
          <div className="lg:col-span-1">
            <QuickInfoCard title="DOCUMENTOS" icon="🆔">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">CURP:</span>
                  <span className="text-sm font-medium">{userData.curp}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">RFC:</span>
                  <span className="text-sm font-medium">{userData.rfc}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">INE:</span>
                  <span className="text-sm font-medium">{userData.ine}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Vigencia:</span>
                  <span className="text-sm font-medium">{userData.fechaVigencia}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Verificado:</span>
                  <span className="text-sm font-medium text-green-600">✓ Sí</span>
                </div>
              </div>
            </QuickInfoCard>
          </div>
        </div>

        {/* ACTIVIDAD RECIENTE */}
        <div className="mt-8">
          <QuickInfoCard title="ACTIVIDAD RECIENTE" icon="📅">
            <div className="space-y-3">
              {activityItems.map((item, index) => (
                <ActivityItem
                  key={index}
                  date={item.date}
                  time={item.time}
                  event={item.event}
                  status={item.status}
                />
              ))}
            </div>
          </QuickInfoCard>
        </div>

        {/* INFORMACIÓN TÉCNICA */}
        <div className="mt-8">
          <QuickInfoCard title="INFORMACIÓN TÉCNICA" icon="🔧">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-600">Object ID</label>
                <span className="text-sm text-gray-900 font-mono bg-gray-50 px-3 py-2 rounded-lg block">
                  666fce2f11e6bdf31138dlaa
                </span>
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-600">UUID</label>
                <span className="text-sm text-gray-900 font-mono bg-gray-50 px-3 py-2 rounded-lg block">
                  ngPAHbEKERZm7P3rMLmK5R
                </span>
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-600">Cognito ID</label>
                <span className="text-sm text-gray-900 font-mono bg-gray-50 px-3 py-2 rounded-lg block">
                  5922587f-2eea-4b0b-b33a-51050c65ff0d
                </span>
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-600">Session ID</label>
                <span className="text-sm text-gray-900 font-mono bg-gray-50 px-3 py-2 rounded-lg block">
                  687ec54d65baca86f2377a00
                </span>
              </div>
            </div>
          </QuickInfoCard>
        </div>

        {/* ACCIONES ADMINISTRATIVAS */}
        <div className="mt-8">
          <QuickInfoCard title="ACCIONES ADMINISTRATIVAS" icon="🛠️">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button className="bg-blue-300 hover:bg-blue-400 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                🔒 Bloquear Usuario
              </button>
              <button className="bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                ✅ Verificar
              </button>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                📧 Reenviar Email
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                📱 SMS
              </button>
              <button className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                🔄 Resetear Contraseña
              </button>
              <button className="bg-blue-800 hover:bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                🗑️ Eliminar
              </button>
              <button className="bg-blue-900 hover:bg-blue-950 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                📤 Exportar Datos
              </button>
            </div>
          </QuickInfoCard>
        </div>
      </div>

      {/* Modal de Perfiles Laborales */}
      <ProfilesModal
        profiles={userProfiles}
        isOpen={isProfilesModalOpen}
        onClose={() => setIsProfilesModalOpen(false)}
      />
    </div>
  );
}

