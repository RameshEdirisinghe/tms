import { Schema, Types } from 'mongoose';

export const TeamSchema = new Schema(
  {
    name: { type: String, required: true },
    supervisorId: { type: Types.ObjectId, ref: 'User', default: null },
    members: [{ type: Types.ObjectId, ref: 'User' }],
    projectId: { type: Types.ObjectId, ref: 'Project', default: null },
    isDeleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);
