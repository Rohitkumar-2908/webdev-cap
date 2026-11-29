import mongoose from 'mongoose';

const studentProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
    cgpa: { type: Number, required: true, min: 0, max: 10 },
    branch: { type: String, required: true, trim: true, maxlength: 80 },
    backlogs: { type: Number, required: true, min: 0, max: 99, default: 0 },
    graduationYear: { type: Number, required: true, min: 2020, max: 2100 },
    phone: { type: String, trim: true, maxlength: 20 },
    skills: [{ type: String, trim: true, maxlength: 40 }],
    bio: { type: String, trim: true, maxlength: 400 },
  },
  { timestamps: true }
);

export default mongoose.models.StudentProfile || mongoose.model('StudentProfile', studentProfileSchema);
