import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Message, MessageDocument } from './schemas/message.schema';
import { CreateMessageDto } from './dto/create-message.dto.ts,';

@Injectable()
export class MessageService {
  constructor(
    @InjectModel(Message.name) private messageModel: Model<MessageDocument>,
  ) {}

  async create(dto: CreateMessageDto): Promise<Message> {
    if (!Types.ObjectId.isValid(dto.sender) || !Types.ObjectId.isValid(dto.chat)) {
      throw new BadRequestException('Invalid sender or chat ID');
    }
    return this.messageModel.create(dto);
  }

  async findByChat(chatId: string): Promise<Message[]> {
    if (!Types.ObjectId.isValid(chatId)) {
      throw new BadRequestException('Invalid chat ID');
    }
    return this.messageModel
      .find({ chat: chatId })
      .populate('sender', '_id userId email fullName')
      .populate('chat', '_id name')
      .populate('readBy', '_id userId email fullName');
  }

  async markAsRead(id: string, userId: string): Promise<Message> {
    if (!Types.ObjectId.isValid(id) || !Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid message or user ID');
    }

    const message = await this.messageModel
      .findById(id)
      .populate('sender', '_id userId email fullName')
      .populate('chat', '_id name')
      .populate('readBy', '_id userId email fullName');
    if (!message) throw new NotFoundException('Message not found');

    if (message.readBy.some((readById) => new Types.ObjectId(readById).equals(userId))) {
      throw new BadRequestException('Message already marked as read by this user');
    }

    message.readBy.push(new Types.ObjectId(userId));
    return message.save();
  }

  async delete(id: string): Promise<Message> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid message ID');
    }

    const message = await this.messageModel
      .findById(id)
      .populate('sender', '_id userId email fullName')
      .populate('chat', '_id name')
      .populate('readBy', '_id userId email fullName');
    if (!message) throw new NotFoundException('Message not found');

    await this.messageModel.deleteOne({ _id: id });
    return message;
  }
}