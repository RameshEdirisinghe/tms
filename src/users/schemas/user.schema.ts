import { Schema } from 'mongoose';

export const UserSchema = new Schema(
  {
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    university: String,
    jobRole: String,
    position: String,
    teamId: { type: Schema.Types.ObjectId, ref: 'Team' },
    isTeamLeader: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },
    availableLeaves: { type: Number, default: 0 },
    role: {
      type: String,
      enum: ['SuperAdmin', 'Admin', 'ViewOnlyAdmin', 'Supervisor', 'UniversityCordinator', 'User'],
      default: 'User',
    },
    profile: {
      fullName: String,
      profilePic: String,
      contactNumber: String,
    },
  },
  { timestamps: true }
);
