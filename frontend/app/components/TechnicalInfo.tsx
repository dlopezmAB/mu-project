'use client'

import { useState } from 'react';

interface TechnicalInfoProps {
  items: {
    label: string;
    value: string;
  }[];
}

export default function TechnicalInfo({ items }: TechnicalInfoProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg border-0 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <span className="text-xl mr-3 text-vibrant-green">🔧</span>
          <h3 className="text-xl font-bold text-gray-900">INFORMACIÓN TÉCNICA</h3>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-vibrant-green hover:text-vibrant-green-dark text-sm font-bold"
        >
          {isExpanded ? '▼' : '▶'} Expandir
        </button>
      </div>
      
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, index) => (
            <div key={index} className="space-y-1">
              <label className="block text-sm font-medium text-gray-600">{item.label}</label>
              <span className="text-sm text-gray-900 font-mono bg-gray-50 px-2 py-1 rounded">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
} 