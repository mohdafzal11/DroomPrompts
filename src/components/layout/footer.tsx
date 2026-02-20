import { Separator } from "@/components/ui/separator"

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "#" },
  { label: "Contact", href: "#" },
]

export function Footer() {
  return (
    <footer className="w-full">
      <Separator />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-6">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} PromptPush
          </p>
        </div>
        <div className="mt-4 flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
          <p className="max-w-md text-xs text-muted-foreground">
            PromptPush buttons open pre-prompted AI chats about your content
            designed for engagement, discoverability, and SEO.
          </p>
          <p className="text-xs text-muted-foreground">
            Made with &#10084; in NYC
          </p>
        </div>
      </div>
    </footer>
  )
}
