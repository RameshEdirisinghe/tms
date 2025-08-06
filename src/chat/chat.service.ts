import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Chat, ChatDocument, ChatType } from './schemas/chat.schema';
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
      .populate('senderId')
      .exec();
    if (!chat) throw new NotFoundException('Chat not found');
    return chat;
  }

  async findTeamChat(teamId: string): Promise<Chat[]> {
    const chats = await this.chatModel
      .find({ teamId, isDeleted: false, type: ChatType.Team }) // Use enum for consistency
      .populate('teamId')
      .populate('senderId')
      .exec();
    if (chats.length === 0) throw new NotFoundException('Team chats not found');
    return chats;
  }

  async findAdminChat(receiverID: string): Promise<Chat[]> {
    const chats = await this.chatModel
      .find({ receiverID, isDeleted: false, type: ChatType.Admin }) // Fix: 'admin' lowercase
      .populate('receiverID')
      .populate('senderId')
      .exec();
    if (chats.length === 0) throw new NotFoundException('Admin chats not found');
    return chats;
  }

  async update(id: string, updateChatDto: UpdateChatDto): Promise<Chat> {
    const updated = await this.chatModel
      .findOneAndUpdate(
        { _id: id, isDeleted: false },
        { ...updateChatDto }, // Remove explicit updatedAt since timestamps handles it
        { new: true }
      )
      .populate('teamId')
      .populate('senderId')
      .exec();
    if (!updated) throw new NotFoundException('Chat not found');
    return updated;
  }

  async remove(id: string): Promise<void> {
    const updated = await this.chatModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    ).exec();
    if (!updated) throw new NotFoundException('Chat not found');
  }
}