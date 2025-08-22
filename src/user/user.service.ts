import { Injectable } from "@nestjs/common";
import { IUser } from "./entity/user.entity";
import { CreateUserDto } from "./dto/user-create.dto";
import { UserUpdateDto } from "./dto/user-update.dto";

@Injectable()
export class UserService {
  private users: IUser[] = [];
  private idCounter = 1;

  create(createUserDto: CreateUserDto): IUser {
    const newUser: IUser = {
      id: this.idCounter++,
      ...createUserDto,
    };
    this.users.push(newUser);
    return newUser;
  }

  findAll(): IUser[] {
    return this.users;
  }

  findOne(id: number): IUser | string {
    const user = this.users.find((u) => u.id === id);
    return user ?? "User not found";
  }

  update(id: number, updateDto: UserUpdateDto): IUser | string {
    const user = this.users.find((u) => u.id === id);
    if (!user) return "User not found";

    Object.assign(user, updateDto);
    return user;
  }

  remove(id: number): string {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) return "User not found";

    this.users.splice(index, 1);
    return "User deleted successfully";
  }
}
