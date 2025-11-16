import { PrismaService } from '../prisma.service';
import { CreateUserDto } from '../common/dto/create-user.dto';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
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
