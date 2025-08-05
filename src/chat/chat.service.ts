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
    return this.chatModel.find().populate('teamId').populate('senderId').exec();
  }

  async findOne(id: string): Promise<Chat> {
    const chat = await this.chatModel.findById(id).populate('teamId').populate('senderId');
    if (!chat) throw new NotFoundException('chat not found');
    return chat;
  }

  async update(id: string, updateChatDto: UpdateChatDto): Promise<Chat> {
    const updated = await this.chatModel
      .findByIdAndUpdate(id, { ...updateChatDto, updatedAt: new Date() }, { new: true })
      .populate('teamId')
      .populate('senderId');
    if (!updated) throw new NotFoundException('Chat not found');
    return updated;
  }

  async remove(id: string): Promise<void> {
    const deleted = await this.chatModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('chat not found');
  }
}