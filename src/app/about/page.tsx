'use client';

import VisitorCenter from '@/components/pavilions/VisitorCenter';
import { useRouter } from 'next/navigation';

export default function AboutPage() {
  const router = useRouter();
  const handleBack = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen">
      <VisitorCenter 
        onBack={handleBack} 
        onNavigate={(to) => router.push(`/${to}`)}
      />
    </div>
  );
}
