interface ActivityItem {
  date: string;
  time: string;
  event: string;
  details?: string;
  status: 'success' | 'warning' | 'info';
}

interface ActivityTimelineProps {
  items: ActivityItem[];
}

export default function ActivityTimeline({ items }: ActivityTimelineProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'info':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-600">Fecha Creación</label>
          <span className="text-sm text-gray-900 font-medium">17/06/2024 05:48</span>
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-600">Fecha Edición</label>
          <span className="text-sm text-gray-900 font-medium">06/08/2025 06:13</span>
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-600">Fecha Activación</label>
          <span className="text-sm text-gray-900 font-medium">18/07/2024 15:06</span>
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-600">Intentos</label>
          <span className="text-sm text-gray-900 font-medium">3 intentos</span>
        </div>
      </div>
      
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-3">📅 INTENTOS DE ACTIVACIÓN:</h4>
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className={`w-3 h-3 rounded-full mt-2 ${getStatusColor(item.status)}`}></div>
              <div className="flex-1">
                <div className="text-sm text-gray-900 font-medium">
                  {item.date} {item.time} - {item.event}
                </div>
                {item.details && (
                  <div className="text-xs text-gray-500 mt-1">{item.details}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 