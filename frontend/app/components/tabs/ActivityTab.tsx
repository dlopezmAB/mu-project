import ActivityTimeline from '../ActivityTimeline';

interface ActivityTabProps {
  activityItems: any[];
}

export default function ActivityTab({ activityItems }: ActivityTabProps) {
  return (
    <div className="space-y-6">
      {/* Cronología de Eventos */}
      <div className="bg-white rounded-xl shadow-lg border-0 p-6">
        <div className="flex items-center mb-6">
          <span className="text-xl mr-3 text-vibrant-green">📅</span>
          <h3 className="text-xl font-bold text-gray-900">CRONOLOGÍA DE EVENTOS</h3>
        </div>
        <ActivityTimeline items={activityItems} />
      </div>

      {/* Estadísticas de Actividad */}
      <div className="bg-white rounded-xl shadow-lg border-0 p-6">
        <div className="flex items-center mb-6">
          <span className="text-xl mr-3 text-vibrant-green">📊</span>
          <h3 className="text-xl font-bold text-gray-900">ESTADÍSTICAS DE ACTIVIDAD</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-600">Días Activo</label>
            <span className="text-sm text-gray-900 font-medium">415 días</span>
          </div>
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-600">Intentos Activación</label>
            <span className="text-sm text-gray-900 font-medium">3 intentos</span>
          </div>
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-600">Último Acceso</label>
            <span className="text-sm text-gray-900 font-medium">Hace 2 horas</span>
          </div>
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-600">Estado</label>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-vibrant-green text-white">
              Activo
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

