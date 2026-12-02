import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid request body." },
        { status: 400 }
      );
    }

    const data = body as Record<string, unknown>;

    const jobTitle =
      typeof data.jobTitle === "string" ? data.jobTitle.trim() : "";

    const fullName =
      typeof data.fullName === "string" ? data.fullName.trim() : "";

    const email =
      typeof data.email === "string"
        ? data.email.trim().toLowerCase()
        : "";

    const phone =
      typeof data.phone === "string" ? data.phone.trim() : "";

    const linkedinUrl =
      typeof data.linkedinUrl === "string"
        ? data.linkedinUrl.trim()
        : "";

    const portfolioUrl =
      typeof data.portfolioUrl === "string"
        ? data.portfolioUrl.trim()
        : "";

    const resumeUrl =
      typeof data.resumeUrl === "string"
        ? data.resumeUrl.trim()
        : "";

    const motivation =
      typeof data.motivation === "string"
        ? data.motivation.trim()
        : "";

    // Required field validation
    if (!jobTitle || jobTitle.length > 150) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid job title." },
        { status: 400 }
      );
    }

    if (fullName.length < 2 || fullName.length > 150) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid full name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email) || email.length > 254) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!resumeUrl || !isValidUrl(resumeUrl)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid resume link." },
        { status: 400 }
      );
    }

    // Optional field validation
    if (phone.length > 30) {
      return NextResponse.json(
        { success: false, message: "Phone number is too long." },
        { status: 400 }
      );
    }

    if (
      linkedinUrl &&
      (!isValidUrl(linkedinUrl) || linkedinUrl.length > 500)
    ) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid LinkedIn URL." },
        { status: 400 }
      );
    }

    if (
      portfolioUrl &&
      (!isValidUrl(portfolioUrl) || portfolioUrl.length > 500)
    ) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid portfolio URL." },
        { status: 400 }
      );
    }

    if (motivation.length > 5000) {
      return NextResponse.json(
        { success: false, message: "Your response is too long." },
        { status: 400 }
      );
    }

    // Save application
    const application = await prisma.jobApplication.create({
      data: {
        jobTitle,
        fullName,
        email,
        phone: phone || null,
        linkedinUrl: linkedinUrl || null,
        portfolioUrl: portfolioUrl || null,
        resumeUrl,
        motivation: motivation || null,
      },
      select: {
        id: true,
        jobTitle: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your application has been submitted successfully.",
        application,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Job application API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while submitting your application.",
      },
      { status: 500 }
    );
  }
}