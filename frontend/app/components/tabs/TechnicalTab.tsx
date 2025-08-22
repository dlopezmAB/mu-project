import TechnicalInfo from '../TechnicalInfo';

interface TechnicalTabProps {
  technicalItems: any[];
}

export default function TechnicalTab({ technicalItems }: TechnicalTabProps) {
  return (
    <div className="space-y-6">
      {/* Identificadores Técnicos */}
      <div className="bg-white rounded-xl shadow-lg border-0 p-6">
        <div className="flex items-center mb-6">
          <span className="text-xl mr-3 text-vibrant-green">🔧</span>
          <h3 className="text-xl font-bold text-gray-900">IDENTIFICADORES TÉCNICOS</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
      </div>

      {/* Acciones Administrativas */}
      <div className="bg-white rounded-xl shadow-lg border-0 p-6">
        <div className="flex items-center mb-6">
          <span className="text-xl mr-3 text-vibrant-green">🛠️</span>
          <h3 className="text-xl font-bold text-gray-900">ACCIONES ADMINISTRATIVAS</h3>
        </div>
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
      </div>
    </div>
  );
}
