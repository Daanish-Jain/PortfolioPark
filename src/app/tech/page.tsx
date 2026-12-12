'use client';

import TechPavilion from '@/components/pavilions/TechPavilion';
import { useRouter } from 'next/navigation';

export default function TechPage() {
  const router = useRouter();
  const handleBack = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen">
      <TechPavilion onBack={handleBack} />
    </div>
  );
}
