import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";



export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid request body" },
        { status: 400 }
      );
    }

    const data = body as Record<string, unknown>;

    const fullName =
      typeof data.fullName === "string" ? data.fullName.trim() : "";

    const workEmail =
      typeof data.workEmail === "string"
        ? data.workEmail.trim().toLowerCase()
        : "";

    const company =
      typeof data.company === "string" ? data.company.trim() : "";

    const industry =
      typeof data.industry === "string" ? data.industry.trim() : "";

    const projectDetails =
      typeof data.projectDetails === "string"
        ? data.projectDetails.trim()
        : "";

    // Basic validation
    if (
      fullName.length < 2 ||
      fullName.length > 150 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail) ||
      workEmail.length > 255 ||
      company.length > 200 ||
      industry.length > 150 ||
      projectDetails.length < 10 ||
      projectDetails.length > 10000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check the form fields and try again.",
        },
        { status: 400 }
      );
    }

    // Save inquiry
    const inquiry = await prisma.contactInquiry.create({
      data: {
        fullName,
        workEmail,
        company: company || null,
        industry: industry || null,
        projectDetails,
      },
      select: {
        id: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your inquiry has been submitted successfully.",
        inquiryId: inquiry.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your inquiry. Please try again later.",
      },
      { status: 500 }
    );
  }
}