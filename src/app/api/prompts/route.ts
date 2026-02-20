import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const categoryId = searchParams.get("categoryId")
    const active = searchParams.get("active")

    const where: Record<string, unknown> = {}
    if (categoryId) where.categoryId = categoryId
    if (active === "true") where.isActive = true

    const prompts = await db.prompt.findMany({
      where,
      include: { category: true },
      orderBy: { order: "asc" },
    })

    return NextResponse.json({ prompts })
  } catch (error) {
    console.error("Failed to fetch prompts:", error)
    return NextResponse.json(
      { error: "Failed to fetch prompts" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const prompt = await db.prompt.create({
      data: body,
      include: { category: true },
    })

    return NextResponse.json({ prompt }, { status: 201 })
  } catch (error) {
    console.error("Failed to create prompt:", error)
    return NextResponse.json(
      { error: "Failed to create prompt" },
      { status: 500 }
    )
  }
}
