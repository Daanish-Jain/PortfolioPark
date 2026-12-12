'use client';

import CommunitySquare from '@/components/pavilions/CommunitySquare';
import { useRouter } from 'next/navigation';

export default function LeadershipPage() {
  const router = useRouter();
  const handleBack = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen">
      <CommunitySquare onBack={handleBack} />
    </div>
  );
}
