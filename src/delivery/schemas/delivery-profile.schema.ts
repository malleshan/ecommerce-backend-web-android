import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type DeliveryProfileDocument = HydratedDocument<DeliveryProfile>;

@Schema({ timestamps: true })
export class DeliveryProfile {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user: Types.ObjectId;

  @Prop({ trim: true })
  vehicleType?: string;

  @Prop({ default: false })
  isOnline: boolean;

  @Prop()
  currentLat?: number;

  @Prop()
  currentLng?: number;

  @Prop({ default: true })
  isAvailable: boolean;
}

export const DeliveryProfileSchema =
  SchemaFactory.createForClass(DeliveryProfile);

DeliveryProfileSchema.index({ user: 1 }, { unique: true });
