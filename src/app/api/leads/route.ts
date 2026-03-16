import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/db";
import { Lead } from "@/models";
import { validateRequestBody, schemas } from "@/lib/validation";

// Public endpoint - anyone can submit
export async function POST(req: Request) {
    try {
        const body = await req.json();

        // Validate input
        const validation = validateRequestBody(body, schemas.lead);
        if (!validation.valid) {
            return NextResponse.json({
                error: "Invalid input",
                details: validation.errors
            }, { status: 400 });
        }

        await connectDB();
        const newLead = await Lead.create(body);
        return NextResponse.json({ success: true, data: newLead });
    } catch (error) {
        return NextResponse.json({ error: "Failed to create lead" }, { status: 500 });
    }
}

// Admin only - list all leads
export async function GET() {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const leads = await Lead.find().sort({ createdAt: -1 });
    return NextResponse.json(leads);
}
