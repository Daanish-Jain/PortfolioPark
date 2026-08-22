'use client';

import PhotographyGardens from '@/components/pavilions/PhotographyGardens';
import { useRouter } from 'next/navigation';

export default function PhotographyPage() {
  const router = useRouter();
  const handleBack = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen">
      <PhotographyGardens onBack={handleBack} />
    </div>
  );
}