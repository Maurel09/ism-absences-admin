'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Rediriger vers la page de connexion
    router.push('/login');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#442A1B] to-[#D17E1F]">
      <div className="text-center text-white">
        <h1 className="text-4xl font-bold mb-4">ISM - Gestion des Absences</h1>
        <p className="text-xl">Redirection vers la page de connexion...</p>
      </div>
    </div>
  );
}
