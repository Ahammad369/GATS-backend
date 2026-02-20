import mongoose, { Document, Schema } from 'mongoose';
import { IUser } from './User';

export interface IDriver extends IUser {
  licenseNumber: string;
  licenseExpiry: Date;
  vehicleIds: mongoose.Types.ObjectId[];
  rating: number;
  totalTrips: number;
  earnings: number;
  isVerified: boolean;
  documents: { type: string; url: string }[];
}

const DriverSchema: Schema = new Schema({
  licenseNumber: { type: String, required: true, unique: true },
  licenseExpiry: { type: Date, required: true },
  vehicleIds: [{ type: Schema.Types.ObjectId, ref: 'Vehicle' }],
  rating: { type: Number, min: 0, max: 5, default: 0 },
  totalTrips: { type: Number, default: 0 },
  earnings: { type: Number, default: 0 },
  isVerified: { type: Boolean, default: false },
  documents: [{ type: { type: String }, url: { type: String } }]
});

export default mongoose.model<IDriver>('Driver', DriverSchema);
