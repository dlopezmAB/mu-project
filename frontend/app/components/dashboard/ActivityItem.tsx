interface ActivityItemProps {
  date: string;
  time: string;
  event: string;
  status: 'success' | 'warning' | 'info';
}

export default function ActivityItem({ date, time, event, status }: ActivityItemProps) {
  const statusColors = {
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800'
  };

  const statusIcons = {
    success: '✅',
    warning: '⚠️',
    info: 'ℹ️'
  };

  return (
    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
      <div className={`px-2 py-1 rounded-full text-xs font-bold ${statusColors[status]}`}>
        {statusIcons[status]}
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{event}</p>
        <p className="text-xs text-gray-600">{date} {time}</p>
      </div>
    </div>
  );
}
