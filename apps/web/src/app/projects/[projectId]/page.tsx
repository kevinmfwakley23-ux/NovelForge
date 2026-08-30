import { notFound } from 'next/navigation';
import { InMemoryProjectRepository } from '@authors-forge/core';

export default async function ProjectPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const project = await new InMemoryProjectRepository().getById(projectId);
  if (!project) notFound();

  return (
    <main className="project-workspace">
      <header className="project-header">
        <a href="/">← Back to Forge</a>
        <span>{project.type} · {project.status}</span>
      </header>
      <section className="project-intro">
        <span className="eyebrow">PROJECT WORKSPACE</span>
        <h1>{project.title}</h1>
        <p>{project.synopsis}</p>
      </section>
      <section className="workspace-grid">
        <a className="workspace-card" href={`/projects/${project.id}/write`}><span>01</span><h2>Write</h2><p>Draft chapters and scenes in the focused manuscript workspace.</p></a>
        <a className="workspace-card" href="#characters"><span>02</span><h2>Characters</h2><p>Build and maintain the people, relationships, motivations, and arcs.</p></a>
        <a className="workspace-card" href="#world"><span>03</span><h2>World</h2><p>Keep places, history, rules, and story facts organized.</p></a>
        <a className="workspace-card" href="#continuity"><span>04</span><h2>Continuity</h2><p>Protect canon and surface contradictions before they reach the manuscript.</p></a>
      </section>
    </main>
  );
}
