import Link from 'next/link';

const roomTypes = [
  { name: 'Cocina', slug: 'kitchen' },
  { name: 'Sala de estar', slug: 'living-room' },
  { name: 'Dormitorio', slug: 'bedroom' },
  { name: 'Baño', slug: 'bathroom' },
  { name: 'Oficina', slug: 'office' },
];

export default function RoomSelection() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Selecciona el tipo de habitación</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roomTypes.map((room) => (
            <Link key={room.slug} href={`/upload?room=${room.slug}`}>
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                <h2 className="text-xl font-semibold text-gray-800">{room.name}</h2>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <Link href="/" className="text-blue-500 hover:text-blue-700">← Volver al inicio</Link>
        </div>
      </div>
    </div>
  );
}