import { notFound } from 'next/navigation';
import { InMemoryProjectRepository } from '@authors-forge/core';
import { WritingSurface } from '@/components/writing/WritingSurface';
import './write.css';

export default async function WritingPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const project = await new InMemoryProjectRepository().getById(projectId);
  if (!project) notFound();
  return <WritingSurface project={project.toJSON()} />;
}
