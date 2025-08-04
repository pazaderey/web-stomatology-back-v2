import {
    Body,
    Controller,
    Delete,
    ForbiddenException,
    Get,
    HttpCode,
    HttpStatus,
    NotFoundException,
    Patch,
    Post,
    Query,
    Req,
    UnprocessableEntityException,
} from "@nestjs/common";

import { UpdateUserDto } from "./dto/update-user.dto";
import { Authorization } from "../auth/authorization.decorator";
import { UserDto } from "./dto/user.dto";
import { UserService } from "./user.service";
import { NonNullQueryPipe } from "../pipes/non-null-query.pipe";
import { AuthRole } from "../auth/roles.enum";

@Controller("user")
export class UserController {
    constructor(private readonly userService: UserService) {}

    @HttpCode(HttpStatus.NO_CONTENT)
    @Patch()
    async save(@Body() user: UpdateUserDto): Promise<void> {}

    @Authorization()
    @Get()
    async getUser(
        @Query("login", new NonNullQueryPipe("login")) login: string,
    ): Promise<UserDto> {
        const user = await this.userService.getByLogin(login);
        if (!user) {
            throw new NotFoundException();
        }

        return user as UserDto;
    }

    @Authorization()
    @Get("info")
    async getInfo(
        @Query("login", new NonNullQueryPipe("login")) login: string,
    ): Promise<any> {}

    @Authorization(AuthRole.ADMIN)
    @Post()
    async createUser(
        @Query("login", new NonNullQueryPipe("login")) login: string,
    ): Promise<string> {
        const result = await this.userService.create(login, undefined);
        if (!result) {
            throw new UnprocessableEntityException();
        }

        return result;
    }

    @Authorization(AuthRole.USER)
    @Delete()
    async deleteUser(
        @Query("login", new NonNullQueryPipe("login")) login: string,
        @Req() req: any,
    ): Promise<void> {
        const username = req.username;
        if (!username || username !== login) {
            throw new ForbiddenException();
        }

        return this.userService.deleteUser(username);
    }
}
