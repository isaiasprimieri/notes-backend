import { Controller, Body, Post, Get, Param, Delete } from '@nestjs/common';
import { Task } from 'generated/prisma/client';
import { CreateTaskBody } from 'src/dtos/create-task-body';
import { TasksRepository } from 'src/repositories/tasks-repository';

@Controller('task')
export class TaskController {
  constructor(
    private tasksRepository: TasksRepository
  ) {}

  @Post()
  async createTask(@Body() body: CreateTaskBody): Promise<Task> {
    const { title, description, status, userId, startTime, endTime } = body;

    const newTask = await this.tasksRepository.create({
      title,
      description,
      status,
      userId,
      startTime,
      endTime,
    });
    return newTask;
  }

  @Get('id/:id')
  async getTaskById(@Param('id') id: string): Promise<Task> {
    const task = await this.tasksRepository.getById(id);
    return task;
  }

  @Get('list')
  async getTaskList(): Promise<Task[]> {
    const taskList = this.tasksRepository.list();
    return taskList;
  }

  @Delete('id/:id')
  async deleteTaskById(@Param('id') id: string): Promise<{ message: string } | void> {
    await this.tasksRepository.delete(id);
    return { message: 'Task deleted successfully' };
  }
}
