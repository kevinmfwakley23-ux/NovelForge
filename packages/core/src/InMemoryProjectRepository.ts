import { Project } from './Project';
import type { ProjectProps } from './Project';
import type { ProjectRepository } from './ProjectRepository';

const seed: ProjectProps[] = [
  { id: 'whispers-under-water', title: 'Whispers Under Water', type: 'Novel', status: 'revision', progress: 68, synopsis: 'A supernatural murder mystery beneath the waters of Pineview Reservoir.', updatedAt: '2026-08-29' },
  { id: 'amethyst-dagger', title: 'The Amethyst Dagger', type: 'Series', status: 'developing', progress: 34, synopsis: 'A fantasy saga built around an ancient weapon and the legacy it awakens.', updatedAt: '2026-08-28' },
  { id: 'boy-behind-the-wall', title: 'The Boy Behind the Wall', type: 'Memoir', status: 'revision', progress: 82, synopsis: 'A memoir of survival, healing, and the road home.', updatedAt: '2026-08-27' },
];

export class InMemoryProjectRepository implements ProjectRepository {
  private readonly projects = new Map(seed.map((props) => [props.id, Project.create(props)]));

  async list(): Promise<readonly Project[]> { return [...this.projects.values()]; }
  async getById(id: string): Promise<Project | undefined> { return this.projects.get(id); }
  async save(project: Project): Promise<void> { this.projects.set(project.id, project); }
}
