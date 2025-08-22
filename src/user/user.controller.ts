import { Body, Controller, Post, Get, Param, Patch, Delete } from "@nestjs/common";
import { UserService } from "./user.service";
import { CreateUserDto } from "./dto/user-create.dto";
import { UserUpdateDto } from "./dto/user-update.dto";

@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  getAll() {
    return this.userService.findAll();
  }

  @Get(":id")
  getById(@Param("id") id: string) {
    return this.userService.findOne(+id);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateDto: UserUpdateDto) {
    return this.userService.update(+id, updateDto);
  }

  @Delete(":id")
  delete(@Param("id") id: string) {
    return this.userService.remove(+id);
  }
}
