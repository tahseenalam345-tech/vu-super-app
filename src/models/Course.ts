import mongoose, { Schema, Document, models } from "mongoose";

export interface ICourse extends Document {
    courseCode: string; // e.g., CS101
    title: string;
    creditHours: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>(
    {
        courseCode: { type: String, required: true, unique: true, uppercase: true, index: true },
        title: { type: String, required: true },
        creditHours: { type: Number, required: true, min: 1, max: 4 },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

const Course = models.Course || mongoose.model<ICourse>("Course", CourseSchema);

export default Course;