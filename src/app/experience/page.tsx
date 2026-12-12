'use client';

import ExperiencePavilion from '@/components/pavilions/ExperiencePavilion';
import { useRouter } from 'next/navigation';

export default function ExperiencePage() {
  const router = useRouter();
  const handleBack = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen">
      <ExperiencePavilion onBack={handleBack} />
    </div>
  );
}
