import { Controller, Get, Body, Post, BadRequestException } from '@nestjs/common';
import { PrismaService } from './database/prisma.service';
import { Task, TaskStatus } from 'generated/prisma/client';
import { randomUUID } from "node:crypto"
import { CreateTaskBody } from './dtos/create-task-body';
import { TasksRepository } from './repositories/tasks-repository';

@Controller('app')
export class AppController {
  constructor(
    private prismaService: PrismaService,
    private tasksRepository: TasksRepository
  ) {}

  @Post('create-task')
  async createTask(@Body() body: CreateTaskBody): Promise<{ tasks: Task }> {
    const { title, description, status, userId, startTime, endTime } = body;

    const tasks = await this.tasksRepository.create({
      title,
      description,
      status,
      userId,
      startTime,
      endTime,
    });
    return { tasks };
  }
}
