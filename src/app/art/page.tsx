'use client';

import ArtMuseum from '@/components/pavilions/ArtMuseum';
import { useRouter } from 'next/navigation';

export default function ArtPage() {
  const router = useRouter();
  const handleBack = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen">
      <ArtMuseum onBack={handleBack} />
    </div>
  );
}
