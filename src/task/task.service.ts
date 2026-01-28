import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { TaskDto } from './dto/task.dto';

@Injectable()
export class TaskService {
  constructor(private prisma: PrismaService) { }

  async getAll(userId: string) {
    return this.prisma.task.findMany({
      where: {
        userId
      }
    })
  }

  async create(dto: TaskDto, userId: string) {
    return this.prisma.task.create({
      data: {
        ...dto,
        user: {
          connect: {
            id: userId
          }
        }
      }
    })
  }

  async update(dto: Partial<TaskDto>, taskId: string, userId: string) {
    return this.prisma.task.update({
      where: {
        userId,
        id: taskId
      },
      data: dto
    })
  }

  async delete(taskId: string) {
    return this.prisma.task.delete({
      where: {
        id: taskId
      }
    })
  }

  async moveTask(taskId: string, targetDate: string, userId: string) {
    // Получаем текущую задачу
    const task = await this.prisma.task.findFirst({
      where: {
        id: taskId,
        userId
      }
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    // Извлекаем чистое имя задачи (убираем старую дату если есть)
    const cleanName = this.extractCleanTaskName(task.name);
    
    // Формируем новое имя с датой
    const today = new Date().toISOString().split('T')[0];
    const newName = targetDate === today ? cleanName : `[${targetDate}] ${cleanName}`;

    // Обновляем задачу
    return this.prisma.task.update({
      where: {
        id: taskId,
        userId
      },
      data: {
        name: newName
      }
    });
  }

  private extractCleanTaskName(taskName: string): string {
    // Убираем префикс даты вида [YYYY-MM-DD] если он есть
    const datePrefix = taskName.match(/^\[(\d{4}-\d{2}-\d{2})\]\s*/);
    if (datePrefix) {
      return taskName.replace(/^\[(\d{4}-\d{2}-\d{2})\]\s*/, '');
    }
    return taskName;
  }
}
