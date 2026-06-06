import { NextResponse } from "next/server";
import dbConnect from "@/lib/db/connect";

export async function GET() {
    try {
        // Attempt to connect to the database
        await dbConnect();

        // If successful, return a 200 OK response
        return NextResponse.json(
            {
                status: "success",
                message: "Database connected successfully! The foundation is solid."
            },
            { status: 200 }
        );
    } catch (error) {
        // If it fails, log the error and return a 500 Server Error
        console.error("Test DB Error:", error);
        return NextResponse.json(
            {
                status: "error",
                message: "Failed to connect to the database. Check your MONGODB_URI in .env.local"
            },
            { status: 500 }
        );
    }
}