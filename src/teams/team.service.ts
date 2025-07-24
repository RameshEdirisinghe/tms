import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

@Injectable()
export class TeamService {
  constructor(
    @InjectModel('Team') private readonly teamModel: Model<any>,
  ) {}

  async create(createDto: CreateTeamDto) {
    const team = new this.teamModel(createDto);
    return team.save();
  }

  async findAll() {
    return this.teamModel.find({ isDeleted: false }).populate('members supervisorId projectId');
  }

  async findById(id: string) {
    const team = await this.teamModel.findOne({ _id: id, isDeleted: false }).populate('members supervisorId projectId');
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

  async remove(id: string) {
    return this.teamModel.findByIdAndUpdate(id, { isDeleted: true, updatedAt: new Date() }, { new: true });
  }

  // Assign/Remove Members
  async addMember(teamId: string, memberId: string) {
    return this.teamModel.findByIdAndUpdate(teamId, { $addToSet: { members: new Types.ObjectId(memberId) } }, { new: true });
  }

  async removeMember(teamId: string, memberId: string) {
    return this.teamModel.findByIdAndUpdate(teamId, { $pull: { members: new Types.ObjectId(memberId) } }, { new: true });
  }

  // Assign Supervisor
  async assignSupervisor(teamId: string, supervisorId: string) {
    return this.teamModel.findByIdAndUpdate(teamId, { supervisorId }, { new: true });
  }

  async removeSupervisor(teamId: string) {
    return this.teamModel.findByIdAndUpdate(teamId, { supervisorId: null }, { new: true });
  }

  // Assign Project
  async assignProject(teamId: string, projectId: string) {
    return this.teamModel.findByIdAndUpdate(teamId, { projectId }, { new: true });
  }

  async removeProject(teamId: string) {
    return this.teamModel.findByIdAndUpdate(teamId, { projectId: null }, { new: true });
  }
}
