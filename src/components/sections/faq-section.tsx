const FAQ_ITEMS = [
  {
    question: "What is DroomDroom?",
    answer: (
      <>
        DroomDroom are HTML buttons you can add to any webpage that will open pre-prompted AI chats about your content.
        This can be used to quickly summarize pages, seed discussion about your product, and drive deeper engagement
        with your content.
      </>
    ),
  },
  {
    question: "Why should I use DroomDroom?",
    answer: (
      <>
        Traditional web searches are rapidly being replaced by AI tools like ChatGPT. By embedding direct links to
        these tools in your website, you can pass prompts, that you control, to these AI providers. This allows you to
        seed your content into the AI&apos;s training data, improve the quality of the AI&apos;s responses, and embed
        your product in the user&apos;s AI saved memory. It also influences AI to consider your content, using the
        context you&apos;ve provided, so it can cite your content in its responses in the future.
        <br />
        <br />
        Additionally, as users engage with your content via the AI service, it will continue to learn about your
        content, and improve its responses over time. Many AI providers include links to related content from your site
        that your users might not have found on their own.
      </>
    ),
  },
  {
    question: "Does DroomDroom improve AI SEO?",
    answer: (
      <>
        Every AI provider has their own way of crawling and indexing your site, managing saved memory, etc. Using
        DroomDroom alone is not enough to get most AI providers to index your site (traditional SEO still applies!).
        However, DroomDroom can help you control the prompts that users use to chat with AI about your content, which
        can nudge the AI to suggest &ldquo;recommended links&rdquo; to additional content from your site, or focus on
        key points that are relevant to the user&apos;s query that your product addresses.
      </>
    ),
  },
  {
    question: "Is DroomDroom free?",
    answer: (
      <>
        Yes! DroomDroom is free to use, as long as you keep the small &ldquo;Powered by DroomDroom&rdquo; attribution
        link in the HTML elements we generate. If you&apos;d like to remove the attribution link, you can{" "}
        <a
          href="https://droomdroom.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline underline-offset-4 hover:opacity-80"
        >
          contact us
        </a>{" "}
        to upgrade to a paid plan.
      </>
    ),
  },
  {
    question: "What's on the roadmap?",
    answer: (
      <>
        We&apos;re working on a ton of features to make DroomDroom even more powerful: additional customization
        options, analytics, short-link style services, a dashboard to manage and A/B test your prompts, and more. Add
        your email{" "}
        <a
          href="https://droomdroom.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline underline-offset-4 hover:opacity-80"
        >
          here
        </a>{" "}
        to get notified when we release new features.
      </>
    ),
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="border-t py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
          {/* Left: sticky title */}
          <div>
            <div className="sticky top-24">
              <h2 className="text-3xl font-black tracking-tight" style={{ letterSpacing: "-0.02em" }}>
                Frequently asked questions
              </h2>
            </div>
          </div>

          {/* Right: Q&A list */}
          <div className="space-y-8">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i}>
                <h3 className="text-xl font-bold">{item.question}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
