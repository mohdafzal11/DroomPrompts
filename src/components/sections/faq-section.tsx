import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQ_ITEMS = [
  {
    question: "What is PromptPush?",
    answer:
      "PromptPush are HTML buttons you can add to any webpage that will open pre-prompted AI chats about your content. This can be used to quickly summarize pages, seed discussion about your product, and drive deeper engagement with your content.",
  },
  {
    question: "Why should I use PromptPush?",
    answer:
      "Your users are already chatting with AI about problems your product solves. Traditional searches are being replaced by AI tools, and embedding direct links allows you to control prompts, seed content into AI training, improve response quality, and embed your product in user memory. AI providers often include recommended links to related content.",
  },
  {
    question: "Does PromptPush improve AI SEO?",
    answer:
      "Each AI provider has different crawling and indexing approaches. PromptPush alone isn't sufficient for indexing — traditional SEO still applies. However, it helps you control the prompts users send to AI, nudging AI to suggest recommended links or focus on key points about your content.",
  },
  {
    question: "Is PromptPush free?",
    answer:
      "Yes! PromptPush is free to use, as long as you keep the small 'Powered by PromptPush' attribution link in the HTML elements we generate. If you'd like to remove the attribution link, you can contact us to upgrade to a paid plan.",
  },
  {
    question: "What's on the roadmap?",
    answer:
      "We're working on a ton of features to make PromptPush even more powerful: additional customization options, analytics, short-link style services, a dashboard to manage and A/B test your prompts, and more. Subscribe to get notified when we release new features.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-2xl">
          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
