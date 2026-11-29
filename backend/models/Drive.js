import mongoose from 'mongoose';

const driveSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
    role: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, required: true, trim: true, maxlength: 1200 },
    minCgpa: { type: Number, required: true, min: 0, max: 10 },
    allowedBranches: { type: [String], required: true, validate: [(value) => value.length > 0, 'Add at least one allowed branch'] },
    maxBacklogs: { type: Number, required: true, min: 0, max: 99 },
    lastDate: { type: Date, required: true },
    packageLpa: { type: Number, min: 0, max: 999 },
    location: { type: String, trim: true, maxlength: 120 },
    status: { type: String, enum: ['open', 'closed'], default: 'open', index: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

driveSchema.index({ lastDate: 1, status: 1 });
driveSchema.index({ createdBy: 1, createdAt: -1 });

export default mongoose.models.Drive || mongoose.model('Drive', driveSchema);
