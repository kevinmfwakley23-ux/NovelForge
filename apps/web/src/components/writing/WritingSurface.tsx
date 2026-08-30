'use client';

import { useState } from 'react';
import type { ProjectProps } from '@authors-forge/core';

export function WritingSurface({ project }: { project: ProjectProps }) {
  const [title, setTitle] = useState('Chapter One');
  const [content, setContent] = useState('Begin the story here…');
  const [saved, setSaved] = useState(true);

  return (
    <main className="writing-studio">
      <header className="writing-toolbar">
        <a href={`/projects/${project.id}`}>← {project.title}</a>
        <div className="save-state" aria-live="polite">{saved ? 'Saved locally' : 'Unsaved changes'}</div>
        <button className="primary" onClick={() => setSaved(true)}>Save draft</button>
      </header>
      <div className="writing-layout">
        <aside className="manuscript-outline"><span className="eyebrow">MANUSCRIPT</span><h2>Structure</h2><button className="outline-item active">01 · {title}</button><button className="outline-add">+ Add chapter</button></aside>
        <section className="editor-column" aria-label="Manuscript editor">
          <input className="chapter-title" value={title} onChange={(event) => { setTitle(event.target.value); setSaved(false); }} aria-label="Chapter title" />
          <textarea className="manuscript-editor" value={content} onChange={(event) => { setContent(event.target.value); setSaved(false); }} aria-label="Chapter content" spellCheck />
          <div className="word-count">{content.trim() ? content.trim().split(/\s+/).length : 0} words</div>
        </section>
        <aside className="forge-context"><span className="eyebrow">FORGE CONTEXT</span><h2>Story memory</h2><p>The full continuity system will live here: characters, canon facts, timeline, research, and scene context available without leaving the manuscript.</p><div className="context-card"><strong>Project</strong><span>{project.title}</span></div><div className="context-card"><strong>Progress</strong><span>{project.progress}% complete</span></div></aside>
      </div>
    </main>
  );
}
