import { PartialType } from "@nestjs/mapped-types";
import { CreateUserDto } from "./user-create.dto";

export class UserUpdateDto extends PartialType(CreateUserDto) { }
