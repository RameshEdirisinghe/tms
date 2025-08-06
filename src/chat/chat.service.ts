import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Chat, ChatDocument} from './schemas/chat.schema';
import { CreateChatDto } from './dto/create-chat.dto';
import { UpdateChatDto } from './dto/update-chat.dto';
import { ChatType } from '../common/enums/chatType.enum';

@Injectable()
export class ChatService {
  constructor(
    @InjectModel(Chat.name) private chatModel: Model<ChatDocument>,
  ) {}

  async create(createChatDto: CreateChatDto): Promise<Chat> {
    const { users, chatType, teamId } = createChatDto;

    const chat = new this.chatModel({
      chatType,
      users,
      teamId,
      isDeleted: false,
    });
    return await chat.save();
  }

  async findAll(): Promise<Chat[]> {
    return this.chatModel
      .find({ isDeleted: false })
      .populate('users')
      .populate({
        path: 'latestMessage',
        populate: { path: 'sender' },
      })
      .exec();
  }

  async findOne(id: string): Promise<Chat> {
    const chat = await this.chatModel
      .findOne({ _id: id, isDeleted: false })
      .populate('users')
      .populate({
        path: 'latestMessage',
        populate: { path: 'sender' },
      })
      .exec();
    if (!chat) throw new NotFoundException('Chat not found');
    return chat;
  }

  async findTeamChat(teamId: string): Promise<Chat[]> {
    const chats = await this.chatModel
      .find({
        isDeleted: false,
        chatType: { $in: [ChatType.Admin_Team, ChatType.Dev_Team] },
        users: teamId, // Assuming teamId is included in users for team chats
      })
      .populate('users')
      .populate({
        path: 'latestMessage',
        populate: { path: 'sender' },
      })
      .exec();
    if (chats.length === 0) throw new NotFoundException('Team chats not found');
    return chats;
  }

  async findAdminChat(userId: string): Promise<Chat[]> {
    const chats = await this.chatModel
      .find({
        isDeleted: false,
        chatType: ChatType.Admin_Dev,
        users: userId,
      })
      .populate('users')
      .populate({
        path: 'latestMessage',
        populate: { path: 'sender' },
      })
      .exec();
    if (chats.length === 0) throw new NotFoundException('Admin chats not found');
    return chats;
  }

  async update(id: string, updateChatDto: UpdateChatDto): Promise<Chat> {
    const updated = await this.chatModel
      .findOneAndUpdate(
        { _id: id, isDeleted: false },
        { ...updateChatDto },
        { new: true },
      )
      .populate('users')
      .populate({
        path: 'latestMessage',
        populate: { path: 'sender' },
      })
      .exec();
    if (!updated) throw new NotFoundException('Chat not found');
    return updated;
  }

  async remove(id: string): Promise<void> {
    const updated = await this.chatModel
      .findOneAndUpdate(
        { _id: id, isDeleted: false },
        { isDeleted: true },
        { new: true },
      )
      .exec();
    if (!updated) throw new NotFoundException('Chat not found');
  }

}