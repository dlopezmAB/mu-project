interface QuickInfoCardProps {
  title: string;
  icon: string;
  children: React.ReactNode;
}

export default function QuickInfoCard({ title, icon, children }: QuickInfoCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg border-0 p-6">
      <div className="flex items-center mb-4">
        <span className="text-xl mr-3 text-vibrant-green">{icon}</span>
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      </div>
      <div className="text-gray-900">
        {children}
      </div>
    </div>
  );
}
