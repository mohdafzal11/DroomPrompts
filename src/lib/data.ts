export const NAV_ITEMS = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  { label: "FAQ", href: "#faq" },
  { label: "Add to Your Site", href: "#setup" },
]

export const HERO_BADGES = [
  { label: "No credit card required", icon: "Check" as const },
  { label: "Instant setup", icon: "Zap" as const },
  { label: "Supports multiple AI providers", icon: "Sparkles" as const },
]

export const FEATURES = [
  {
    icon: "TrendingUp" as const,
    title: "Drive traffic, SEO, and engagement through AI",
    description:
      "When users click PromptPush buttons, they're sent to AI providers with pre-prompted content and links back to your site. This drives engagement, improves discoverability, and creates a feedback loop that benefits your SEO.",
  },
  {
    icon: "FileText" as const,
    title: "Summarize any content with one click",
    description:
      "Embed summarization buttons on any page, allowing visitors to instantly get AI-powered summaries of your content. Users can then ask follow-up questions, with AI citing your content as the source.",
  },
  {
    icon: "Settings" as const,
    title: "Customize PromptPush for any use case",
    description:
      "Customize every aspect of PromptPush — appearance, behavior, button text, prompts, and which AI services to support. Match your brand and optimize for your specific use case.",
  },
]

export const CODE_EXAMPLES = [
  {
    label: "Light Mode",
    code: `<!-- Add the PromptPush script -->
<script src="https://cdn.promptpush.ai/promptpush.js"></script>

<!-- Add a PromptPush button -->
<div class="promptpush"
  data-theme="light"
  data-url="https://yoursite.com/page">
</div>`,
  },
  {
    label: "Dark Mode",
    code: `<!-- Add the PromptPush script -->
<script src="https://cdn.promptpush.ai/promptpush.js"></script>

<!-- Add a PromptPush button (dark) -->
<div class="promptpush"
  data-theme="dark"
  data-url="https://yoursite.com/page">
</div>`,
  },
  {
    label: "Custom Text",
    code: `<!-- Add the PromptPush script -->
<script src="https://cdn.promptpush.ai/promptpush.js"></script>

<!-- Custom button text -->
<div class="promptpush"
  data-theme="light"
  data-text="Ask AI about this article"
  data-url="https://yoursite.com/page">
</div>`,
  },
  {
    label: "Custom Prompt",
    code: `<!-- Add the PromptPush script -->
<script src="https://cdn.promptpush.ai/promptpush.js"></script>

<!-- Custom prompt -->
<div class="promptpush"
  data-theme="light"
  data-prompt="Summarize this page and suggest 3 related topics"
  data-url="https://yoursite.com/page">
</div>`,
  },
  {
    label: "Custom Services",
    code: `<!-- Add the PromptPush script -->
<script src="https://cdn.promptpush.ai/promptpush.js"></script>

<!-- Choose specific AI services -->
<div class="promptpush"
  data-theme="light"
  data-services="chatgpt,claude,perplexity"
  data-url="https://yoursite.com/page">
</div>`,
  },
]

export const FAQ_ITEMS = [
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

export const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "#" },
  { label: "Contact", href: "#" },
]
