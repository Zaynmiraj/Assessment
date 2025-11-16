import { PrismaService } from '../prisma.service';
import { CreateProjectDto } from '../common/dto/create-project.dto';
export declare class ProjectsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createProjectDto: CreateProjectDto): Promise<{
        name: string;
        id: number;
        description: string;
        createdById: number;
    }>;
    findAll(): Promise<{
        name: string;
        id: number;
        description: string;
        createdById: number;
    }[]>;
}
