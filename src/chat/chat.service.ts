import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Chat, ChatDocument } from './schemas/chat.schema';
import { CreateChatDto } from './dto/create-chat.dto';
import { UpdateChatDto } from './dto/update-chat.dto';

@Injectable()
export class ChatService {
  constructor(@InjectModel(Chat.name) private chatModel: Model<ChatDocument>) {}

  async create(createChatDto: CreateChatDto): Promise<Chat> {
    const chat = new this.chatModel(createChatDto);
    return chat.save();
  }

  async findAll(): Promise<Chat[]> {
    return this.chatModel
      .find({ isDeleted: false })
      .populate('teamId')
      .populate('senderId')
      .exec();
  }

  async findOne(id: string): Promise<Chat> {
    const chat = await this.chatModel
      .findOne({ _id: id, isDeleted: false })
      .populate('teamId')
      .populate('senderId');
    if (!chat) throw new NotFoundException('Chat not found');
    return chat;
  }

  async findTeamChat(teamId: string): Promise<Chat[]> {
    return this.chatModel
      .find({ teamId, isDeleted: false })
      .populate('teamId')
      .populate('senderId')
      .exec();
  }

  async update(id: string, updateChatDto: UpdateChatDto): Promise<Chat> {
    const updated = await this.chatModel
      .findOneAndUpdate(
        { _id: id, isDeleted: false },
        { ...updateChatDto, updatedAt: new Date() },
        { new: true }
      )
      .populate('teamId')
      .populate('senderId');
    if (!updated) throw new NotFoundException('Chat not found');
    return updated;
  }

  async remove(id: string): Promise<void> {
    const updated = await this.chatModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!updated) throw new NotFoundException('Chat not found');
  }
}