import type { Project } from './Project';

export interface ProjectRepository {
  list(): Promise<readonly Project[]>;
  getById(id: string): Promise<Project | undefined>;
  save(project: Project): Promise<void>;
}
