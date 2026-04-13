import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './database/prisma.service';
import { ConfigModule } from '@nestjs/config';
import { TasksRepository } from './repositories/tasks-repository';
import { PrismaTaskRepository } from './repositories/prisma/prisma-task-repository';
import { TaskController } from './controllers/task.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
  ],
  controllers: [AppController, TaskController],
  providers: [
    PrismaService, 
    {
      provide: TasksRepository,
      useClass: PrismaTaskRepository,
    }
  ],
})
export class AppModule {}
