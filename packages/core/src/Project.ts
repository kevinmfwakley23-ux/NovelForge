export type ProjectStatus = 'draft' | 'developing' | 'revision' | 'complete';

export interface ProjectProps {
  readonly id: string;
  readonly title: string;
  readonly type: 'Novel' | 'Series' | 'Memoir' | 'Short Story' | 'Screenplay';
  readonly status: ProjectStatus;
  readonly progress: number;
  readonly synopsis: string;
  readonly updatedAt: string;
}

export class Project {
  private constructor(private readonly props: ProjectProps) {}

  static create(props: ProjectProps): Project {
    if (!props.id.trim()) throw new Error('Project id is required.');
    if (!props.title.trim()) throw new Error('Project title is required.');
    if (props.progress < 0 || props.progress > 100) throw new Error('Project progress must be between 0 and 100.');
    return new Project(Object.freeze({ ...props }));
  }

  get id(): string { return this.props.id; }
  get title(): string { return this.props.title; }
  get type(): ProjectProps['type'] { return this.props.type; }
  get status(): ProjectStatus { return this.props.status; }
  get progress(): number { return this.props.progress; }
  get synopsis(): string { return this.props.synopsis; }
  get updatedAt(): string { return this.props.updatedAt; }

  toJSON(): ProjectProps { return { ...this.props }; }
}
