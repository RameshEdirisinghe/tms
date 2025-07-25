import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

@Injectable()
export class TeamService {
  constructor(@InjectModel('Team') private readonly teamModel: Model<any>) {}

  async create(createDto: CreateTeamDto) {
    return await this.teamModel.create(createDto);
  }

  async findAll() {
    console.log("executed findAll method");
    const teams = await this.teamModel.find({ isDeleted: false }).populate(['supervisorId', 'members', 'projectId']);
    if (!teams || teams.length === 0) {
      throw new NotFoundException('No teams found');
    }
    console.log("teams found:", teams);
    return teams;
  }

  async findOne(id: string) {
    const team = await this.teamModel.findOne({ _id: id, isDeleted: false }).populate(['supervisorId', 'members', 'projectId']);
    if (!team) throw new NotFoundException('Team not found');
    return team;
  }

  async update(id: string, updateDto: UpdateTeamDto) {
    const updated = await this.teamModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { ...updateDto, updatedAt: new Date() },
      { new: true },
    );
    if (!updated) throw new NotFoundException('Team not found');
    return updated;
  }

  async deactivate(id: string) {
    const deactivated = await this.teamModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true, updatedAt: new Date() },
      { new: true },
    );
    if (!deactivated) throw new NotFoundException('Team not found');
    return deactivated;
  }

  async addMember(teamId: string, userId: string) {
    return this.teamModel.findByIdAndUpdate(teamId, { $addToSet: { members: userId } }, { new: true });
  }

  async removeMember(teamId: string, userId: string) {
    return this.teamModel.findByIdAndUpdate(teamId, { $pull: { members: userId } }, { new: true });
  }

  async assignSupervisor(teamId: string, supervisorId: string) {
    return this.teamModel.findByIdAndUpdate(teamId, { supervisorId }, { new: true });
  }
}
