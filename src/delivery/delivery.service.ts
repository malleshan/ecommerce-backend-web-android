import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  DeliveryProfile,
  DeliveryProfileDocument,
} from './schemas/delivery-profile.schema';

@Injectable()
export class DeliveryService {
  constructor(
    @InjectModel(DeliveryProfile.name)
    private readonly profileModel: Model<DeliveryProfileDocument>,
  ) {}

  async getOrCreate(userId: string): Promise<DeliveryProfileDocument> {
    const existing = await this.profileModel.findOne({ user: userId }).exec();
    if (existing) {
      return existing;
    }
    return this.profileModel.create({ user: new Types.ObjectId(userId) });
  }

  async goOnline(userId: string): Promise<DeliveryProfileDocument> {
    const profile = await this.getOrCreate(userId);
    profile.isOnline = true;
    await profile.save();
    return profile;
  }

  async goOffline(userId: string): Promise<DeliveryProfileDocument> {
    const profile = await this.getOrCreate(userId);
    profile.isOnline = false;
    await profile.save();
    return profile;
  }

  async updateLocation(
    userId: string,
    lat: number,
    lng: number,
  ): Promise<DeliveryProfileDocument> {
    const profile = await this.getOrCreate(userId);
    profile.currentLat = lat;
    profile.currentLng = lng;
    await profile.save();
    return profile;
  }

  async listAssignedOrders(userId: string): Promise<unknown[]> {
    await this.getOrCreate(userId);
    // Stub: wire to orders module when available.
    return [];
  }

  async accept(userId: string, orderId: string): Promise<{ ok: boolean; orderId: string }> {
    await this.getOrCreate(userId);
    // Stub: assign the order to this partner when orders module exists.
    return { ok: true, orderId };
  }

  async markDelivered(
    userId: string,
    orderId: string,
  ): Promise<{ ok: boolean; orderId: string }> {
    await this.getOrCreate(userId);
    // Stub: mark order delivered when orders module exists.
    return { ok: true, orderId };
  }
}
