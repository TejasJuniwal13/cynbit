
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const allowedProducts = [
  "Cynbit Studio",
  "TenantEase",
  "Revio",
];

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

    const product =
      typeof data.product === "string" ? data.product.trim() : "";

    const fullName =
      typeof data.fullName === "string" ? data.fullName.trim() : "";

    const workEmail =
      typeof data.workEmail === "string"
        ? data.workEmail.trim().toLowerCase()
        : "";

    const companyName =
      typeof data.companyName === "string"
        ? data.companyName.trim()
        : "";

    const message =
      typeof data.message === "string" ? data.message.trim() : "";

    if (
      !allowedProducts.includes(product) ||
      fullName.length < 2 ||
      fullName.length > 150 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail) ||
      workEmail.length > 255 ||
      companyName.length > 200 ||
      message.length < 10 ||
      message.length > 10000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check your form details and try again.",
        },
        { status: 400 }
      );
    }

    const demoRequest = await prisma.productDemoRequest.create({
      data: {
        product,
        fullName,
        workEmail,
        companyName: companyName || null,
        message,
      },
      select: {
        id: true,
        product: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your demo request has been submitted successfully.",
        requestId: demoRequest.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Product demo API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your request. Please try again later.",
      },
      { status: 500 }
    );
  }
}
