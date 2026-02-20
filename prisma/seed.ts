import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  // Clean existing data
  await prisma.prompt.deleteMany()
  await prisma.category.deleteMany()
  await prisma.faq.deleteMany()
  await prisma.siteConfig.deleteMany()

  // Create categories
  const engagement = await prisma.category.create({
    data: {
      name: "Engagement",
      slug: "engagement",
      description: "Prompts designed to drive user engagement",
      icon: "TrendingUp",
      order: 1,
    },
  })

  const summarization = await prisma.category.create({
    data: {
      name: "Summarization",
      slug: "summarization",
      description: "Prompts for content summarization",
      icon: "FileText",
      order: 2,
    },
  })

  const custom = await prisma.category.create({
    data: {
      name: "Custom",
      slug: "custom",
      description: "Custom and specialized prompts",
      icon: "Settings",
      order: 3,
    },
  })

  // Create prompts
  await prisma.prompt.createMany({
    data: [
      {
        title: "Discuss this article with AI",
        description: "Open a discussion about the article content",
        content:
          "Read the content at {url} and start a discussion about the key topics covered.",
        slug: "discuss-article",
        categoryId: engagement.id,
        order: 1,
      },
      {
        title: "Find related content",
        description: "Ask AI to find related articles and resources",
        content:
          "Based on the content at {url}, suggest related articles, resources, and further reading.",
        slug: "find-related",
        categoryId: engagement.id,
        order: 2,
      },
      {
        title: "Summarize this page",
        description: "Get a quick AI summary of any page",
        content:
          "Provide a concise summary of the content at {url}, highlighting the key points and takeaways.",
        slug: "summarize-page",
        categoryId: summarization.id,
        order: 1,
      },
      {
        title: "Create key takeaways",
        description: "Extract the most important points",
        content:
          "Read the content at {url} and create a bulleted list of the top 5 key takeaways.",
        slug: "key-takeaways",
        categoryId: summarization.id,
        order: 2,
      },
      {
        title: "Translate this content",
        description: "Translate page content to another language",
        content:
          "Translate the main content at {url} into the user's preferred language.",
        slug: "translate-content",
        categoryId: custom.id,
        order: 1,
      },
      {
        title: "Generate social media post",
        description: "Create a social post from the content",
        content:
          "Based on the content at {url}, create an engaging social media post with relevant hashtags.",
        slug: "social-post",
        categoryId: custom.id,
        order: 2,
      },
    ],
  })

  // Create FAQs
  await prisma.faq.createMany({
    data: [
      {
        question: "What is PromptPush?",
        answer:
          "PromptPush are HTML buttons you can add to any webpage that will open pre-prompted AI chats about your content. This can be used to quickly summarize pages, seed discussion about your product, and drive deeper engagement with your content.",
        order: 1,
      },
      {
        question: "Why should I use PromptPush?",
        answer:
          "Your users are already chatting with AI about problems your product solves. Traditional searches are being replaced by AI tools, and embedding direct links allows you to control prompts, seed content into AI training, improve response quality, and embed your product in user memory.",
        order: 2,
      },
      {
        question: "Does PromptPush improve AI SEO?",
        answer:
          "Each AI provider has different crawling and indexing approaches. PromptPush alone isn't sufficient for indexing — traditional SEO still applies. However, it helps you control the prompts users send to AI, nudging AI to suggest recommended links or focus on key points about your content.",
        order: 3,
      },
      {
        question: "Is PromptPush free?",
        answer:
          "Yes! PromptPush is free to use, as long as you keep the small 'Powered by PromptPush' attribution link in the HTML elements we generate. If you'd like to remove the attribution link, you can contact us to upgrade to a paid plan.",
        order: 4,
      },
      {
        question: "What's on the roadmap?",
        answer:
          "We're working on a ton of features to make PromptPush even more powerful: additional customization options, analytics, short-link style services, a dashboard to manage and A/B test your prompts, and more.",
        order: 5,
      },
    ],
  })

  console.log("Database seeded successfully!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
