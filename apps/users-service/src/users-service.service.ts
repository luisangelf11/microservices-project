import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { DatabaseService } from '@app/database';
import { CreateUserDto } from 'libs/dtos/create-user.dto';

@Injectable()
export class UsersServiceService {
  constructor(private prisma: DatabaseService) {}

  async findAll() {
    const users = await this.prisma.user.findMany();
    return users;
  }

  async createUser(body: CreateUserDto) {
    try {
      const user = await this.prisma.user.create({
        data: {
          email: body.email,
          name: body.name,
        },
      });
      return user;
    } catch (error) {
      if (error instanceof Error)
        return {message: error.message, success: false};
    }
  }
}
