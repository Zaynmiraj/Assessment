import { ProjectsService } from './projects.service';
import { CreateProjectDto } from '../common/dto/create-project.dto';
export declare class ProjectsController {
    private readonly projectsService;
    constructor(projectsService: ProjectsService);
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
