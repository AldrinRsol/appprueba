'use client';

import { useState } from 'react';
import catalogData from '../data/catalog.json';

export default function CatalogPage() {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Catálogo de muebles</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {catalogData.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-lg shadow-md">
              <img src={item.image} alt={item.name} className="w-full h-48 object-cover mb-4" />
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p className="text-gray-600">${item.price}</p>
              <button
                onClick={() => toggleItem(item.id)}
                className={`mt-2 py-1 px-3 rounded ${
                  selectedItems.includes(item.id)
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-800'
                }`}
              >
                {selectedItems.includes(item.id) ? 'Seleccionado' : 'Seleccionar'}
              </button>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <button
            onClick={() => {
              // Navigate to editor with selected items
              const items = selectedItems.join(',');
              window.location.href = `/editor?items=${items}`;
            }}
            disabled={selectedItems.length === 0}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
          >
            Ir al editor
          </button>
        </div>
        <div className="mt-4">
          <a href="/upload" className="text-blue-500 hover:text-blue-700">← Volver a subir imagen</a>
        </div>
      </div>
    </div>
  );
}