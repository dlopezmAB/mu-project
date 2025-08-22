'use client'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          🚀 MU - Proyecto Full-Stack
        </h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
            Opciones de Detalle de Usuario
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <a 
              href="/user-detail" 
              className="block p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="text-center">
                <div className="text-4xl mb-4">📋</div>
                <h3 className="text-xl font-bold mb-2">Opción 1 - Cards</h3>
                <p className="text-blue-100">Vista de tarjetas organizadas por secciones</p>
              </div>
            </a>
            
            <a 
              href="/user-detail-tabs" 
              className="block p-6 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="text-center">
                <div className="text-4xl mb-4">📑</div>
                <h3 className="text-xl font-bold mb-2">Opción 2 - Tabs</h3>
                <p className="text-green-100">Vista organizada en pestañas</p>
              </div>
            </a>
            
            <a 
              href="/user-detail-dashboard" 
              className="block p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="text-center">
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-xl font-bold mb-2">Opción 3 - Dashboard</h3>
                <p className="text-purple-100">Vista de mini dashboard</p>
              </div>
            </a>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Proyecto MU - Sistema de Detalle de Usuario</p>
        </div>
      </div>
    </div>
  );
} 