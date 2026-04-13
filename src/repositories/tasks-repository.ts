import { Task } from "generated/prisma/client";
import { TaskCreateInput } from "generated/prisma/models";

export abstract class TasksRepository {
    abstract create(task: Omit<TaskCreateInput, 'id'>): Promise<Task>;
    abstract getById(id: string): Promise<Task>;
    abstract list(): Promise<Task[]>;
    abstract delete(id: string): Promise<void>;
}