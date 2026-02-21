const FOOTER_LINKS = [
  { label: "Home", href: "https://droomdroom.com" },
  { label: "Blog", href: "https://droomdroom.com/blog" },
  { label: "Contact", href: "https://droomdroom.com/contact" },
]

export function Footer() {
  return (
    <>
      {/* First footer row: links + description */}
      <footer className="border-t">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[2fr_3fr]">
            {/* Links column */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                DroomDroom
              </p>
              <ul className="space-y-2">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Description column */}
            <div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                DroomDroom buttons open pre-prompted AI chats about your content designed for engagement,
                discoverability, and SEO.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
