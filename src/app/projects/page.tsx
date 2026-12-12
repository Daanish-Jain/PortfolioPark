'use client';

import ProjectExpedition from '@/components/pavilions/ProjectExpedition';
import { useRouter } from 'next/navigation';

export default function ProjectsPage() {
  const router = useRouter();
  const handleBack = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen">
      <ProjectExpedition onBack={handleBack} />
    </div>
  );
}
