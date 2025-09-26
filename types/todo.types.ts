export interface CreateTodoData {
  title: string;
  description?: string;
  ownerId: number;
}

export interface TodoRequest {
  title: string;
  description: string | null;
  completed: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UpdateTodoData {
  title?: string;
  description?: string;
  completed?: boolean;
}
