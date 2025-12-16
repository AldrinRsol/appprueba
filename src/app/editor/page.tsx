'use client';

import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import Draggable from 'react-draggable';
import html2canvas from 'html2canvas';
import catalogData from '../data/catalog.json';

interface FurnitureItem {
  id: string;
  name: string;
  image: string;
  price: number;
}

export default function EditorPage() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [selectedItems, setSelectedItems] = useState<FurnitureItem[]>([]);
  const searchParams = useSearchParams();
  const itemsParam = searchParams.get('items');
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const img = localStorage.getItem('uploadedImage');
    setImageUrl(img);

    if (itemsParam) {
      const ids = itemsParam.split(',');
      const items = catalogData.filter(item => ids.includes(item.id));
      setSelectedItems(items);
    }
  }, [itemsParam]);

  const handleSave = async () => {
    if (editorRef.current) {
      const canvas = await html2canvas(editorRef.current);
      const link = document.createElement('a');
      link.download = 'homeviewar-design.png';
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  if (!imageUrl) {
    return <div>Cargando...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Editor Visual</h1>
        <div ref={editorRef} className="relative bg-white p-4 rounded-lg shadow-md">
          <img src={imageUrl} alt="Uploaded room" className="w-full h-auto max-h-96 object-contain" />
          {selectedItems.map((item, index) => (
            <Draggable key={item.id}>
              <div className="absolute cursor-move" style={{ top: `${10 + index * 40}px`, left: '10px' }}>
                <img src={item.image} alt={item.name} className="w-32 h-32 object-contain border border-gray-300" />
              </div>
            </Draggable>
          ))}
        </div>
        <div className="mt-8">
          <button onClick={handleSave} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded mr-4">
            Guardar como imagen
          </button>
          <a href="/catalog" className="text-blue-500 hover:text-blue-700">← Volver al catálogo</a>
        </div>
      </div>
    </div>
  );
}