import { InMemoryProjectRepository } from '@authors-forge/core';
import { StudioShell } from '@/components/studio/StudioShell';

export default async function HomePage() {
  const repository = new InMemoryProjectRepository();
  const projects = (await repository.list()).map((project) => project.toJSON());
  return <StudioShell projects={projects} />;
}
