import { Task } from "generated/prisma/client";
import { TaskCreateInput } from "generated/prisma/models";
import { TasksRepository } from "../tasks-repository";
import { PrismaService } from "src/database/prisma.service";
import { randomUUID } from "node:crypto";
import { Injectable, NotFoundException } from "@nestjs/common";

@Injectable()
export class PrismaTaskRepository implements TasksRepository {

    constructor(private prismaService: PrismaService) {}

    async create(body: TaskCreateInput): Promise<Task> {
        const task = await this.prismaService.task.create({
            data: {
                ...body,
                id: randomUUID(),
            },
          });
        return task;
    }

    async getById(id: string): Promise<Task> {
        const task = await this.prismaService.task.findUnique({
            where: { id },
        });
        if (!task) {
            throw new NotFoundException('Task not found');
        }
        return task;
    }

    async list(): Promise<Task[]> {
        const taskList = await this.prismaService.task.findMany();
        return taskList;
    }

    async delete(id: string): Promise<void> {
        await this.prismaService.task.delete({
            where: { id },
        });
    }

}