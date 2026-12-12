'use client';

import HallOfFame from '@/components/pavilions/HallOfFame';
import { useRouter } from 'next/navigation';

export default function AchievementsPage() {
  const router = useRouter();
  const handleBack = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen">
      <HallOfFame onBack={handleBack} />
    </div>
  );
}
