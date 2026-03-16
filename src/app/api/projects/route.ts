import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/db";
import { Project } from "@/models";

export async function GET() {
    try {
        await connectDB();
        const list = await Project.find().sort({ order: 1 });
        return NextResponse.json(list);
    } catch (error) {
        console.error("Failed to fetch projects:", error);
        return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        await connectDB();

        // Slug check
        if (body.title && !body.slug) {
            body.slug = body.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
        }

        const newItem = await Project.create(body);
        return NextResponse.json(newItem);
    } catch (error: any) {
        if (error.code === 11000) return NextResponse.json({ error: "Slug already exists" }, { status: 400 });
        return NextResponse.json({ error: "Failed to create" }, { status: 500 });
    }
}
