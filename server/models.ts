import mongoose from 'mongoose';

const { Schema, model, models } = mongoose;

const serviceSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    index: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    shortTitle: { type: String, required: true },
    description: { type: String, required: true },
    baseMinAed: { type: Number, required: true },
    baseMaxAed: { type: Number, required: true },
    standardMinutes: { type: Number, required: true },
    expressMinutes: { type: Number, required: true },
    warrantyMonths: { type: Number, required: true },
    problemPhrase: { type: String, required: true },
    componentTier: { type: String, required: true },
    featured: { type: Boolean, default: false },
    hotspot: {
      x: Number,
      y: Number,
      layer: String,
    },
  },
  { timestamps: true }
);

const bookingSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, index: true },
    customerName: { type: String, required: true, maxlength: 80 },
    phoneMasked: { type: String, required: true },
    deviceModel: { type: String, required: true, maxlength: 80 },
    brand: { type: String, enum: ['iphone', 'samsung', 'pixel', 'other'], required: true },
    serviceId: { type: String, required: true },
    serviceTitle: { type: String, required: true },
    urgency: { type: String, enum: ['standard', 'express'], required: true },
    estimateMinAed: { type: Number, required: true },
    estimateMaxAed: { type: Number, required: true },
    estimatedMinutes: { type: Number, required: true },
    warrantyMonths: { type: Number, default: 3 },
    warrantyExpiresAt: { type: String, default: '' },
    status: {
      type: String,
      enum: ['received', 'diagnostics', 'repairing', 'quality_check', 'ready'],
      default: 'received',
    },
    notes: { type: String, default: '', maxlength: 280 },
    technicianNote: { type: String, default: '', maxlength: 240 },
  },
  { timestamps: true }
);

const reviewSchema = new Schema(
  {
    authorName: { type: String, required: true, maxlength: 60 },
    deviceModel: { type: String, required: true, maxlength: 60 },
    serviceTitle: { type: String, required: true, maxlength: 60 },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, maxlength: 320 },
    turnaroundLabel: { type: String, default: 'Same day' },
  },
  { timestamps: true }
);

const adminConfigSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    passwordSalt: { type: String, required: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export const ServiceModel = models.RepairService || model('RepairService', serviceSchema);
export const BookingModel = models.Booking || model('Booking', bookingSchema);
export const ReviewModel = models.Review || model('Review', reviewSchema);
export const AdminConfigModel =
  models.AdminConfig || model('AdminConfig', adminConfigSchema);
