import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/db";
import { Page, Project, TeamMember, Lead, BlogPost } from "@/models";

export const dynamic = 'force-dynamic';

export async function GET() {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        await connectDB();

        const [
            pagesCount,
            projectsCount,
            teamCount,
            leadsCount,
            blogPostsCount
        ] = await Promise.all([
            Page.countDocuments(),
            Project.countDocuments(),
            TeamMember.countDocuments(),
            Lead.countDocuments(),
            BlogPost.countDocuments()
        ]);

        return NextResponse.json({
            pages: pagesCount,
            projects: projectsCount,
            team: teamCount,
            leads: leadsCount,
            articles: blogPostsCount
        });
    } catch (error) {
        console.error("Stats fetch error:", error);
        return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
    }
}
