import InfoGrid from '../InfoGrid';

interface GeneralAndIdentityTabProps {
  userData: any;
}

export default function GeneralAndIdentityTab({ userData }: GeneralAndIdentityTabProps) {
  return (
    <div className="space-y-6">
      {/* Información Personal Detallada */}
      <div className="bg-white rounded-xl shadow-lg border-0 p-6">
        <div className="flex items-center mb-6">
          <span className="text-xl mr-3 text-vibrant-green">👤</span>
          <h3 className="text-xl font-bold text-gray-900">INFORMACIÓN PERSONAL DETALLADA</h3>
        </div>
        <InfoGrid 
          items={[
            { label: "Nombre", value: "Luis Gustavo" },
            { label: "Apellido Paterno", value: "Timoteo" },
            { label: "Apellido Materno", value: "Victoriano" },
            { label: "Género", value: userData.genero }
          ]}
          className="mb-6"
        />
        <InfoGrid 
          items={[
            { label: "Fecha Nacimiento", value: userData.fechaNacimiento },
            { label: "Nacionalidad", value: userData.nacionalidad },
            { label: "Email", value: userData.email, isValid: true },
            { label: "Teléfono", value: userData.telefono, isValid: true }
          ]}
          className="mb-6"
        />
        <InfoGrid 
          items={[
            { label: "Estado", value: "Verificado", isStatus: true },
            { label: "Último Login", value: userData.ultimoLogin }
          ]}
        />
      </div>

      {/* Documentos Oficiales */}
      <div className="bg-white rounded-xl shadow-lg border-0 p-6">
        <div className="flex items-center mb-6">
          <span className="text-xl mr-3 text-vibrant-green">🆔</span>
          <h3 className="text-xl font-bold text-gray-900">DOCUMENTOS OFICIALES</h3>
        </div>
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
      </div>
    </div>
  );
}
