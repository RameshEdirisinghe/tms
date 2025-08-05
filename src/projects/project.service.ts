import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Project, ProjectDocument } from './schemas/project.schema';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectService {
  constructor(
    @InjectModel(Project.name) private projectModel: Model<ProjectDocument>,
  ) {}

  async create(dto: CreateProjectDto): Promise<Project> {
    const project = new this.projectModel(dto);
    return project.save();
  }

  async findAll(): Promise<Project[]> {
    return this.projectModel
      .find()
      .populate('teams', '_id userId email fullName')
      .exec();
  }

  async findOne(id: string): Promise<Project> {
    const project = await this.projectModel
      .findById(id)
      .populate('teams', '_id userId email fullName');
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async findByTeam(teamId: string): Promise<Project[]> {
    return this.projectModel
      .find({ teams: teamId })
      .populate('teams', '_id userId email fullName')
      .exec();
  }

  async update(id: string, dto: UpdateProjectDto): Promise<Project> {
    const updated = await this.projectModel
      .findByIdAndUpdate(id, { ...dto, updatedAt: new Date() }, { new: true })
      .populate('teams', '_id userId email fullName');

    if (!updated) throw new NotFoundException('Project not found');
    return updated;
  }

  async addTeamsToProject(
    projectId: string,
    teamIds: string[],
  ): Promise<Project> {
    const project = await this.projectModel.findById(projectId);
    if (!project) throw new NotFoundException('Project not found');

    const existingTeamIds = project.teams.map((id) => id.toString());

    const newTeamObjectIds = teamIds
      .filter((id) => !existingTeamIds.includes(id))
      .map((id) => new Types.ObjectId(id));

    project.teams.push(...newTeamObjectIds);

    const updatedProject = await project.save();
    return updatedProject.toObject();
  }

  async removeTeamFromProject(
    projectId: string,
    teamId: string,
  ): Promise<Project> {
    const project = await this.projectModel.findById(projectId);
    if (!project) throw new NotFoundException('Project not found');

    project.teams = project.teams.filter(
      (id: Types.ObjectId) => id.toString() !== teamId,
    );

    return await project.save();
  }

  async remove(id: string): Promise<void> {
    const deleted = await this.projectModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Project not found');
  }
}
