'use client';

import GrandExitStation from '@/components/pavilions/GrandExitStation';
import { useRouter } from 'next/navigation';

export default function ContactPage() {
  const router = useRouter();
  const handleBack = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen">
      <GrandExitStation onBack={handleBack} />
    </div>
  );
}
