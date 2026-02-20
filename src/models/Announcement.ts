import mongoose, { Document, Schema } from 'mongoose';

export interface IAnnouncement extends Document {
  title: string;
  content: string;
  targetAudience: 'all' | 'travelers' | 'drivers' | 'admins';
  isActive: boolean;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  expiresAt?: Date;
}

const AnnouncementSchema: Schema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  targetAudience: { type: String, enum: ['all', 'travelers', 'drivers', 'admins'], default: 'all' },
  isActive: { type: Boolean, default: true },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date }
});

export default mongoose.model<IAnnouncement>('Announcement', AnnouncementSchema);
