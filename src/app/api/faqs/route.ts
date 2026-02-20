import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const faqs = await db.faq.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    })

    return NextResponse.json({ faqs })
  } catch (error) {
    console.error("Failed to fetch FAQs:", error)
    return NextResponse.json(
      { error: "Failed to fetch FAQs" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const faq = await db.faq.create({
      data: body,
    })

    return NextResponse.json({ faq }, { status: 201 })
  } catch (error) {
    console.error("Failed to create FAQ:", error)
    return NextResponse.json(
      { error: "Failed to create FAQ" },
      { status: 500 }
    )
  }
}
