import mongoose from 'mongoose';

const historySchema = new mongoose.Schema(
  {
    status: { type: String, enum: ['applied', 'test', 'interview', 'selected'], required: true },
    note: { type: String, trim: true, maxlength: 300 },
    changedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const applicationSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    drive: { type: mongoose.Schema.Types.ObjectId, ref: 'Drive', required: true },
    status: { type: String, enum: ['applied', 'test', 'interview', 'selected'], default: 'applied', index: true },
    history: { type: [historySchema], default: [] },
    appliedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

applicationSchema.index({ student: 1, drive: 1 }, { unique: true });
applicationSchema.index({ drive: 1, status: 1 });

export default mongoose.models.Application || mongoose.model('Application', applicationSchema);
