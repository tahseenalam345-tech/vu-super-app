import mongoose, { Schema, Document, models } from "mongoose";

export interface IUser extends Document {
    firebaseUid: string;
    email: string;
    name: string;
    studentId: string; // VU Student ID (e.g., bc123456789)
    studyProgram: string;
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
    {
        firebaseUid: { type: String, required: true, unique: true, index: true },
        email: { type: String, required: true, unique: true },
        name: { type: String, required: true },
        studentId: { type: String, required: true, unique: true },
        studyProgram: { type: String, required: true },
    },
    { timestamps: true }
);

// We check if the model exists before compiling it to prevent OverwriteModelError in Next.js
const User = models.User || mongoose.model<IUser>("User", UserSchema);

export default User;