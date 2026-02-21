"use client"

import { PromptPushButton } from "@/components/ui/promptpush-button"

export function HeroSection() {
  return (
    <section
      id="hero"
      className="bg-background pb-0 pt-24 text-center text-foreground"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">

        {/* Hero title */}
        <h1
          className="font-black text-foreground"
          style={{ fontSize: "4.2rem", letterSpacing: "-0.04em", lineHeight: 1.2 }}
        >
          Drive{" "}
          <span className="">AI-Powered Engagement</span>
          <br />
          From Any Page
        </h1>

        {/* Hero description */}
        <p
          className="mx-auto mt-6 text-muted-foreground"
          style={{ fontSize: "1.25rem", lineHeight: 1.5, maxWidth: "45rem" }}
        >
          DroomDroom buttons open pre-prompted AI chats about your content designed for engagement,
          discoverability, and SEO.
        </p>

        {/* Demo button + arrow */}
        <div className="mt-8 flex flex-col items-center">
          {/* The "Why is this useful?" dropdown button */}
          <PromptPushButton />

          {/* Arrow pointing UP at the button above it */}
          <div className="" style={{ position: "relative", height: "80px", width: "200px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/prompts/image.png"
              alt=""
              className="dark:invert"
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%) translateX(-45px)",
                opacity: 0.7,
                width: "160px",
                height: "auto",
              }}
            />
          </div>

          <em className="text-sm text-muted-foreground pt-2">
            Add buttons like this anywhere on your site
          </em>
        </div>

        {/* Feature badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 pb-16 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="text-teal-500">
              <path d="M3.604 7.197l7.138 -3.109a.96 .96 0 0 1 1.27 .527l4.924 11.902a1 1 0 0 1 -.514 1.304l-7.137 3.109a.96 .96 0 0 1 -1.271 -.527l-4.924 -11.903a1 1 0 0 1 .514 -1.304z" />
              <path d="M15 4h1a1 1 0 0 1 1 1v3.5" />
              <path d="M20 6c.264 .112 .52 .217 .768 .315a1 1 0 0 1 .53 1.311l-2.298 5.374" />
            </svg>
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="text-amber-500">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11" />
            </svg>
            <span>Instant setup</span>
          </div>
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="text-violet-500">
              <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
              <path d="M20 3v4" /><path d="M22 5h-4" /><path d="M4 17v2" /><path d="M5 18H3" />
            </svg>
            <span>Supports multiple AI providers</span>
          </div>
        </div>
      </div>
    </section>
  )
}
