export interface CreateRoleProps {
  name: string;
  description: string | null;
}

export class Role {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<Role>) {
    Object.assign(this, partial);
  }
}
