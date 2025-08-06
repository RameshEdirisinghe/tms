import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { KanbanItem, KanbanItemDocument } from './schemas/kanban-item.schema';
import { CreateKanbanItemDto } from './dto/create-kanban-item.dto';
import { UpdateKanbanItemDto } from './dto/update-kanban-item.dto';
import { KanbanItemStatus } from '../common/enums/kanbanItemStatus.enum';
import { PlatformScoreService } from '../platform-score/platform-score.service';
import { UserService } from '../users/users.service';

@Injectable()
export class KanbanItemService {
  constructor(
    @InjectModel(KanbanItem.name)
    private readonly model: Model<KanbanItemDocument>,
    private readonly platformScoreService: PlatformScoreService,
  ) {}

  async create(dto: CreateKanbanItemDto) {
    const item = new this.model(dto);
    return item.save();
  }

  async findByTeam(teamId: string) {
    return this.model
      .find({ teamId, isDeleted: false })
      .populate('assignedTo', 'fullName email')
      .populate('assignedBy', 'fullName email')
      .populate('supervisorId', 'fullName email')
      .populate('createdBy', 'fullName email');
  }

  async findById(id: string) {
    const item = await this.model
      .findOne({ _id: id, isDeleted: false })
      .populate('assignedTo', 'fullName email')
      .populate('assignedBy', 'fullName email')
      .populate('supervisorId', 'fullName email')
      .populate('createdBy', 'fullName email');

    if (!item) throw new NotFoundException('Kanban Item not found');

    return item;
  }

  async assignMembers(id: string, assignedTo: string[]) {
    const item = await this.model.findById(id);
    if (!item || item.isDeleted) {
      throw new NotFoundException('Kanban Item not found');
    }

    item.assignedTo = assignedTo.map((userId) => new Types.ObjectId(userId));
    return item.save();
  }

  async changeStatus(id: string, status: KanbanItemStatus, changerId: string) {
    const item = await this.model.findOne({ _id: id, isDeleted: false });

    if (!item) {
      throw new NotFoundException('Kanban item not found');
    }

    const changerObj = new Types.ObjectId(changerId);

    const assignedBy = item.assignedBy?.toString();
    const supervisorId = item.supervisorId?.toString();
    const assignedTo = item.assignedTo.map((u) => u.toString());

    const isChangerValid =
      changerObj.equals(assignedBy) ||
      changerObj.equals(supervisorId) ||
      assignedTo.includes(changerId);

    if (!isChangerValid) {
      throw new ForbiddenException(
        'Only assigned user, assigner or supervisor can update status',
      );
    }

    item.status = status;
    await item.save();

    const populatedItem = await this.findById(id);
    const members = populatedItem.assignedTo;

    for (const member of members) {
      await this.platformScoreService.increaseKanbanScore(member._id.toString());
    }

    return {
      message: 'Status updated successfully',
      status: item.status,
    };
  }

  async update(id: string, dto: UpdateKanbanItemDto) {
    const item = await this.model.findByIdAndUpdate(id, dto, { new: true });
    if (!item) throw new NotFoundException('Kanban Item not found');
    return item;
  }

  async softDelete(id: string) {
    const item = await this.model.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true },
    );
    if (!item) throw new NotFoundException('Kanban Item not found');
    return item;
  }
}
