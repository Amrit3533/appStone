import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class IssuesService {
  constructor(private prisma: PrismaService) {}

  create(dto, user) {
    return this.prisma.issue.create({
      data: {
        ...dto,
        organizationId: user.organizationId,
      },
    });
  }

  findAll(user) {
    return this.prisma.issue.findMany({
      where: { organizationId: user.organizationId },
    });
  }

  findOne(id: number, user) {
    return this.prisma.issue.findFirst({
      where: { id, organizationId: user.organizationId },
    });
  }

  async update(id: number, dto, user) {
    const issue = await this.findOne(id, user);
    if (!issue) throw new NotFoundException();

    if (dto.status || dto.assigneeId) {
      await this.prisma.activity.create({
        data: {
          issueId: id,
          action: 'Status or assignee updated',
        },
      });
    }

    return this.prisma.issue.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number, user) {
    const issue = await this.findOne(id, user);
    if (!issue) throw new NotFoundException();

    return this.prisma.issue.delete({
      where: { id },
    });
  }
}
