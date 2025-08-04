import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Team, TeamDocument } from './schemas/team.schema';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

@Injectable()
export class TeamService {
  constructor(
    @InjectModel(Team.name)
    private readonly teamModel: Model<TeamDocument>,
  ) {}

  async create(dto: CreateTeamDto) {
    try {
      return await this.teamModel.create(dto);
    } catch (error) {
      throw new BadRequestException('Failed to create team');
    }
  }

  async findAll() {
    const teams = await this.teamModel
      .find({ isDeleted: false })
      .populate('supervisorId', '_id userId email fullName')
      .populate('members', '_id userId email fullName');

    if (!teams.length) throw new NotFoundException('No teams found');
    return teams;
  }

  async findOne(id: string) {
    this.validateObjectId(id);
    const team = await this.teamModel
      .findOne({ _id: id, isDeleted: false })
      .populate('supervisorId', '_id userId email fullName')
      .populate('members', '_id userId email fullName');

    if (!team) throw new NotFoundException('Team not found');
    return team;
  }

  async deactivate(id: string) {
    this.validateObjectId(id);
    const team = await this.teamModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true, updatedAt: new Date() },
      { new: true },
    );
    if (!team) throw new NotFoundException('Team not found');
    return team;
  }

  async assignSupervisor(teamId: string, supervisorId: string | null) {
    this.validateObjectId(teamId);

    if (supervisorId && !Types.ObjectId.isValid(supervisorId)) {
      throw new BadRequestException('Invalid supervisor ID');
    }

    const updated = await this.teamModel
      .findByIdAndUpdate(teamId, { supervisorId }, { new: true })
      .populate('supervisorId', '_id userId email fullName')
      .populate('members', '_id userId email fullName');

    if (!updated) throw new NotFoundException('Team not found');
    return updated;
  }

  async modifyMembers(teamId: string, memberIds: string[], action: 'add' | 'remove') {
    this.validateObjectId(teamId);

    if (!Array.isArray(memberIds) || memberIds.length === 0) {
      throw new BadRequestException('Members array is required');
    }

    const updateOperator =
      action === 'add'
        ? { $addToSet: { members: { $each: memberIds } } }
        : { $pull: { members: { $in: memberIds } } };

    const updated = await this.teamModel
      .findByIdAndUpdate(teamId, updateOperator, { new: true })
      .populate([
        {
          path: 'supervisorId',
          select: '_id userId email fullName',
        },
        {
          path: 'members',
          select: '_id userId email fullName',
        }
      ]);

    if (!updated) throw new NotFoundException('Team not found');
    return updated;
  }

  private validateObjectId(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID');
    }
  }
}