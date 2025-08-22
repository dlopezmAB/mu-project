'use client'

import UserDetailCard from '../components/UserDetailCard';
import InfoGrid from '../components/InfoGrid';
import ActivityTimeline from '../components/ActivityTimeline';
import TechnicalInfo from '../components/TechnicalInfo';
import ProfileCard from '../components/ProfileCard';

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

const technicalItems = [
  { label: "Object ID", value: userData.objectId },
  { label: "Cognito ID", value: userData.cognitoId },
  { label: "UUID", value: userData.uuid },
  { label: "Session ID", value: userData.sessionId }
];

export default function UserDetailPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-vibrant-green text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white drop-shadow-sm">👤 DETALLE DE USUARIO</h1>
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
        <div className="space-y-6">
          
          {/* Tarjeta 1: Información General */}
          <UserDetailCard title="INFORMACIÓN GENERAL" icon="📋" className="border-l-4 border-l-vibrant-green">
            <InfoGrid 
              items={[
                { label: "Nombre", value: userData.nombre },
                { label: "Email", value: userData.email, isValid: true },
                { label: "Teléfono", value: userData.telefono, isValid: true },
                { label: "Estado", value: "Verificado", isStatus: true }
              ]}
              className="mb-6"
            />
            <InfoGrid 
              items={[
                { label: "Fecha Nacimiento", value: userData.fechaNacimiento },
                { label: "Género", value: userData.genero },
                { label: "Nacionalidad", value: userData.nacionalidad },
                { label: "Último Login", value: userData.ultimoLogin }
              ]}
            />
          </UserDetailCard>

          {/* Tarjeta 2: Información Laboral */}
          <ProfileCard profiles={userProfiles} />

          {/* Tarjeta 3: Documentos de Identidad */}
          <UserDetailCard title="DOCUMENTOS DE IDENTIDAD" icon="🆔">
            <InfoGrid 
              items={[
                { label: "CURP", value: userData.curp },
                { label: "RFC", value: userData.rfc },
                { label: "INE", value: userData.ine },
                { label: "Clave Electoral", value: userData.claveElectoral }
              ]}
              className="mb-6"
            />
            <InfoGrid 
              items={[
                { label: "Fecha Vigencia", value: userData.fechaVigencia },
                { label: "Verificado", value: "Sí", isStatus: true },
                { label: "Estado", value: "Aprobado", isStatus: true },
                { label: "Session ID", value: userData.sessionId }
              ]}
            />
          </UserDetailCard>

          {/* Tarjeta 4: Historial de Actividad */}
          <UserDetailCard title="HISTORIAL DE ACTIVIDAD" icon="📊">
            <ActivityTimeline items={activityItems} />
          </UserDetailCard>

          {/* Tarjeta 5: Información Técnica */}
          <TechnicalInfo items={technicalItems} />

        </div>
      </div>
    </div>
  );
} 