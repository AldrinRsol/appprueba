'use client';

import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user, signIn, signOutUser } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">HomeViewAR</h1>
        <p className="text-lg text-gray-600 mb-8">Visualiza el rediseño de tu hogar con IA</p>
        {user ? (
          <div className="mb-8">
            <p className="text-gray-700">Bienvenido, {user.displayName}</p>
            <button onClick={signOutUser} className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded mr-4">
              Cerrar sesión
            </button>
            <Link href="/room" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Comenzar
            </Link>
          </div>
        ) : (
          <div className="mb-8">
            <button onClick={signIn} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-4">
              Iniciar sesión con Google
            </button>
            <Link href="/room" className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
              Continuar sin cuenta
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
