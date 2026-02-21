const FEATURES = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h4l13 -13a1.5 1.5 0 0 0 -4 -4l-13 13v4" />
        <path d="M14.5 5.5l4 4" />
        <path d="M12 8l-5 -5l-4 4l5 5" />
        <path d="M7 8l-1.5 1.5" />
        <path d="M16 12l5 5l-4 4l-5 -5" />
        <path d="M16 17l-1.5 1.5" />
      </svg>
    ),
    title: "Drive traffic, SEO, and engagement through AI",
    description:
      "When users click your DroomDroom button, they're taken to the AI provider of their choice, pre-prompted with your content and links. This drives additional engagement with your content as the AI cites content from your other pages, blog, docs, etc.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12a2 2 0 0 0 2 -2v-4a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2" />
        <path d="M2 12a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-4a2 2 0 0 1 2 -2" />
        <path d="M9 16v-8h3.5a2 2 0 1 1 0 4h-3.5h4a2 2 0 1 1 0 4h-4z" />
      </svg>
    ),
    title: "Summarize any content with one click",
    description:
      "Embed a \"Summarize\" button on any page that users can click to summarize the page content with AI. Since it starts as a chat, they can ask follow-up questions, and the AI will cite your content to answer them.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 3m0 2a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z" />
        <path d="M19 6h1a2 2 0 0 1 2 2a5 5 0 0 1 -5 5l-5 0v2" />
        <path d="M10 15m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z" />
      </svg>
    ),
    title: "Customize DroomDroom for any use case",
    description:
      "You can customize how DroomDroom buttons look and behave, adding your own prompt text, controlling which AI services are displayed, and more.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="border-t bg-muted/20 py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-black tracking-tight md:text-4xl" style={{ letterSpacing: "-0.02em" }}>
            Why Use DroomDroom?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
            Your users are already chatting with AI about problems your product solves.
            <br />
            DroomDroom helps you control the narrative to drive additional engagement with your content.
          </p>
        </div>

        {/* 2-column: GIF left, features right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
          {/* Left: animated GIF */}
          <div className="flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/prompts/flow.gif"
              alt="DroomDroom flow"
              className="w-full rounded-lg"
            />
          </div>

          {/* Right: features list */}
          <div className="space-y-8">
            {FEATURES.map((feature, i) => (
              <div key={i} className="flex gap-4">
                {/* Icon box */}
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
                  style={{ backgroundColor: "hsl(176 59% 43% / 0.1)", color: "hsl(176 59% 43%)" }}
                >
                  {feature.icon}
                </div>
                {/* Text */}
                <div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="mt-1 text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
