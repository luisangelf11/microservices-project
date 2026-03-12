import { Controller } from '@nestjs/common';
import { UsersServiceService } from './users-service.service';
import { MessagePattern } from '@nestjs/microservices';
import { CreateUserDto } from 'libs/dtos/create-user.dto';

@Controller()
export class UsersServiceController {
  constructor(private readonly usersServiceService: UsersServiceService) {}

  @MessagePattern({cmd: "get-users"})
  async findAll() {
    return await this.usersServiceService.findAll();
  }

  @MessagePattern({cmd: "create-user"})
  async createUser(body: CreateUserDto) {
    return await this.usersServiceService.createUser(body);
  }
}
