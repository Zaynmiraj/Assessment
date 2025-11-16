import { UsersService } from './users.service';
import { CreateUserDto } from '../common/dto/create-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): Promise<{
        name: string;
        email: string;
        role: string;
        id: number;
    }>;
    findAll(): Promise<{
        name: string;
        email: string;
        role: string;
        id: number;
    }[]>;
}
