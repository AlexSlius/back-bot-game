import { Injectable } from '@nestjs/common';

import { PrismaService } from 'prisma/prisma.service';
import { SendEmail } from 'src/common/services/mail.service';

import { CreateQuestionDto } from './dto/create-question.dto';

@Injectable()
export class QuestionService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly sendEmail: SendEmail,
  ) { }

  async create(createQuestionDto: CreateQuestionDto) {
    const {
      chatId,
      messageId,
      nickname,
      name,
      phone,
      cityId,
      team,
      question,
      answer,
    } = createQuestionDto;

    const res = await this.prisma.question.create({
      data: {
        chatId,
        messageId,
        nickname,
        name,
        phone,
        city: {
          connect: { id: cityId }
        },
        team,
        question,
        answer,
        status: {
          connect: { id: 9 }
        }
      }
    });

    const resUsers = await this.prisma.user.findMany({
      where: {
        city: {
          some: {
            id: cityId
          }
        }
      }
    });

    // the question is already saved — a failed email notice must not turn it into an error for the bot
    for (const user of resUsers) {
      try {
        await this.sendEmail.sendBotQuestionNotice(user.email, name, question);
      } catch (error) {
        console.error(`Failed to send question notice to user #${user.id}`, error?.message);
      }
    }

    return {
      data: {
        isAdd: !!res?.id
      }
    }
  }
}
