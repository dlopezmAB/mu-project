interface UserDetailCardProps {
  title: string;
  icon: string;
  children: React.ReactNode;
  className?: string;
}

export default function UserDetailCard({ title, icon, children, className = "" }: UserDetailCardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-lg border-0 p-6 ${className}`}>
      <div className="flex items-center mb-6">
        <span className="text-xl mr-3 text-vibrant-green">{icon}</span>
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
      </div>
      {children}
    </div>
  );
} 