import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, match: [/^\S+@\S+\.\S+$/, 'Enter a valid email'] },
    password: { type: String, required: true, minlength: 60, select: false },
    role: { type: String, enum: ['student', 'officer', 'admin'], default: 'student', index: true },
    refreshTokenHash: { type: String, select: false },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model('User', userSchema);
