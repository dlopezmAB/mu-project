interface InfoItem {
  label: string;
  value: string;
  isValid?: boolean;
  isStatus?: boolean;
}

interface InfoGridProps {
  items: InfoItem[];
  className?: string;
}

export default function InfoGrid({ items, className = "" }: InfoGridProps) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="space-y-1">
          <label className="block text-sm font-medium text-gray-600">{item.label}</label>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-900 font-medium">{item.value}</span>
            {item.isValid && (
              <span className="text-green-500 text-xs">✅ Válido</span>
            )}
            {item.isStatus && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-vibrant-green text-white">
                ✅ {item.value}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
} 