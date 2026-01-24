export interface CreateProjectProps {
  name: string;
  type: string | null;
  status: string | null;
}

export class Project {
  id: string;
  name: string;
  type: string | null;
  status: string | null;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<Project>) {
    Object.assign(this, partial);
  }
}
