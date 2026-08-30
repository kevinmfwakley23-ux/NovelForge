import { describe, expect, it } from 'vitest';
import { Project } from './Project';

describe('Project', () => {
  const valid = () => Project.create({
    id: 'project-1',
    title: 'A Story',
    type: 'Novel',
    status: 'developing',
    progress: 25,
    synopsis: 'A synopsis.',
    updatedAt: '2026-08-29',
  });

  it('creates a valid immutable project', () => {
    const project = valid();
    expect(project.title).toBe('A Story');
    expect(project.toJSON().progress).toBe(25);
  });

  it('rejects invalid progress', () => {
    expect(() => Project.create({ ...valid().toJSON(), progress: 101 })).toThrow();
    expect(() => Project.create({ ...valid().toJSON(), progress: -1 })).toThrow();
  });

  it('rejects a missing title', () => {
    expect(() => Project.create({ ...valid().toJSON(), title: ' ' })).toThrow();
  });
});
