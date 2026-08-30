'use client';

import { useState } from 'react';
import type { ProjectProps } from '@authors-forge/core';

const nav = ['Forge', 'Projects', 'Characters', 'World', 'Research', 'Timeline'];

export function StudioShell({ projects }: { projects: ProjectProps[] }) {
  const [active, setActive] = useState('Forge');
  const [prompt, setPrompt] = useState('');

  return (
    <main className="studio">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">AF</span><div><strong>Author&apos;s Forge</strong><small>WRITING STUDIO</small></div></div>
        <nav aria-label="Primary">
          {nav.map((item) => <button key={item} className={active === item ? 'nav-item active' : 'nav-item'} onClick={() => setActive(item)}>{item}</button>)}
        </nav>
        <div className="sidebar-bottom"><button className="nav-item">Settings</button><div className="profile"><span>KW</span><div><strong>Author</strong><small>Workspace</small></div></div></div>
      </aside>

      <section className="workspace">
        <header className="topbar"><div><span className="eyebrow">THE FORGE</span><h1>{active}</h1></div><div className="top-actions"><button className="ghost">Search</button><button className="primary">+ New Project</button></div></header>
        <div className="content">
          <section className="hero-card">
            <div><span className="eyebrow">CREATIVE COMMAND CENTER</span><h2>Turn the idea into a story worth remembering.</h2><p>Build characters, shape worlds, protect continuity, and write with an AI partner that understands the project—not just the prompt.</p></div><div className="forge-orb"><div>AF</div></div>
          </section>
          <section className="section-head"><div><span className="eyebrow">YOUR WORK</span><h2>Active projects</h2></div><button className="link">View all →</button></section>
          <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.id}><div className="project-top"><span className="type">{project.type}</span><span className="status">{project.status}</span></div><h3>{project.title}</h3><p className="synopsis">{project.synopsis}</p><div className="progress-row"><span>Story progress</span><b>{project.progress}%</b></div><div className="progress"><i style={{ width: `${project.progress}%` }} /></div><button className="open">Open project →</button></article>)}</div>
          <section className="ai-panel"><div><span className="eyebrow">FORGE ASSISTANT</span><h2>What are we building next?</h2><p>Ask about continuity, structure, scenes, characters, research, or the next best step in your project.</p></div><form onSubmit={(event) => { event.preventDefault(); }}><textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="Tell the Forge what you want to work on..." rows={3} /><button className="primary" type="submit">Enter the Forge →</button></form></section>
        </div>
      </section>
    </main>
  );
}
