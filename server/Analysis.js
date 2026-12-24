import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  { ownerId: { type: String, index: true }, fileName: String, role: String, score: Number, summary: String,
    skills: [String], strengths: [String], missingSkills: [String], suggestions: [String] },
  { timestamps: true }
);

export default mongoose.model('Analysis', schema);
