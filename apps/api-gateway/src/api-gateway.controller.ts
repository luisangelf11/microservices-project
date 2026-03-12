import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CLIENTS_SERVICE } from 'config/clients-service';
import { CreateUserDto } from 'libs/dtos/create-user.dto';

@Controller()
export class ApiGatewayController {
  constructor(@Inject(CLIENTS_SERVICE.USER) private readonly client: ClientProxy) {}

  @Get()
  getHello() {
    return this.client.send({ cmd: 'get-users' }, {});
  }

  @Post()
  createUser(@Body() body: CreateUserDto) {
    return this.client.send({ cmd: 'create-user' }, body);
  }
}
