import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { UserRole } from '../../common/enums/role.enum';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ unique: true })
  userId: string;

  @Prop({ unique: true })
  email: string;

  @Prop()
  passwordHash: string;

  @Prop()
  fullName?: string;

  @Prop()
  university?: string;

  @Prop()
  jobRole?: string;

  @Prop()
  position?: string;

  @Prop({ default: null })
  teamId?: string;

  @Prop({ default: false })
  isTeamLeader: boolean;

  @Prop({ default: false })
  isDeleted: boolean;

  @Prop({ default: null })
  profilePic?: string;

  @Prop()
  contactNumber?: string;

  @Prop({ default: 23 })
  availableLeaves: number;

  @Prop({ type: String, enum: UserRole, default: UserRole.User})
  userRole: UserRole;
}

export const UserSchema = SchemaFactory.createForClass(User);
