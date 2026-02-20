import mongoose, { Document, Schema } from 'mongoose';

export interface IVehicle extends Document {
  driverId: mongoose.Types.ObjectId;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  color: string;
  seatingCapacity: number;
  vehicleType: 'sedan' | 'suv' | 'hatchback' | 'van';
  registrationNumber: string;
  insuranceExpiry: Date;
  isActive: boolean;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

const VehicleSchema: Schema = new Schema({
  driverId: { type: Schema.Types.ObjectId, ref: 'Driver', required: true },
  make: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  licensePlate: { type: String, required: true, unique: true },
  color: { type: String, required: true },
  seatingCapacity: { type: Number, required: true },
  vehicleType: { type: String, enum: ['sedan', 'suv', 'hatchback', 'van'], required: true },
  registrationNumber: { type: String, required: true },
  insuranceExpiry: { type: Date, required: true },
  isActive: { type: Boolean, default: true },
  images: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model<IVehicle>('Vehicle', VehicleSchema);
