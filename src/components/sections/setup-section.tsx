"use client"

import { ChevronRight } from "lucide-react"

const codeStyle: React.CSSProperties = {
  fontSize: "12px",
  border: "1px solid hsl(var(--border))",
  backgroundColor: "hsl(var(--muted))",
  padding: "10px",
  borderRadius: "5px",
  overflowX: "auto",
  maxWidth: "100%",
  margin: 0,
  fontFamily: "monospace",
  color: "hsl(var(--foreground))",
  display: "block",
  whiteSpace: "pre-wrap",
  wordBreak: "break-all",
}

const ROW_ONE = [
  {
    label: "Light Mode",
    buttonProps: {
      "data-droomdroom": "true",
      "data-droomdroom-theme": "light",
      "data-droomdroom-text": "Summarize (Light Mode)",
      "data-droomdroom-style": "dropdown",
    },
    code: `<span data-droomdroom="true" data-droomdroom-theme="light" data-droomdroom-style="dropdown"></span>`,
  },
  {
    label: "Dark Mode",
    buttonProps: {
      "data-droomdroom": "true",
      "data-droomdroom-theme": "dark",
      "data-droomdroom-text": "Summarize (Dark Mode)",
      "data-droomdroom-style": "dropdown",
    },
    code: `<span data-droomdroom="true" data-droomdroom-theme="dark" data-droomdroom-style="dropdown"></span>`,
  },
  {
    label: "Dark Mode",
    buttonProps: {
      "data-droomdroom": "true",
      "data-droomdroom-theme": "dark",
      "data-droomdroom-text": "Quick Summary",
      "data-droomdroom-style": "dropdown",
    },
    code: `<span data-droomdroom="true" data-droomdroom-theme="dark" data-droomdroom-text="Summarize this Page" data-droomdroom-style="dropdown"></span>`,
  },
]

const ROW_TWO = [
  {
    label: "Custom Text",
    buttonProps: {
      "data-droomdroom": "true",
      "data-droomdroom-theme": "light",
      "data-droomdroom-text": "Custom Text",
      "data-droomdroom-style": "dropdown",
    },
    code: `<span data-droomdroom="true" data-droomdroom-theme="light" data-droomdroom-style="dropdown"></span>`,
  },
  {
    label: "Custom Prompt",
    buttonProps: {
      "data-droomdroom": "true",
      "data-droomdroom-theme": "dark",
      "data-droomdroom-text": "Get a Summary of Pricing",
      "data-droomdroom-style": "dropdown",
    },
    code: `<span data-droomdroom="true" data-droomdroom-theme="light" data-droomdroom-text="Summarize this Page" data-droomdroom-style="dropdown"></span>`,
  },
  {
    label: "Custom Services",
    buttonProps: {
      "data-droomdroom": "true",
      "data-droomdroom-theme": "dark",
      "data-droomdroom-style": "dropdown",
      "data-droomdroom-services": "chatgpt,grok",
    },
    code: `<span data-droomdroom="true" data-droomdroom-theme="light" data-droomdroom-text="Summarize this Page" data-droomdroom-style="dropdown"></span>`,
  },
]

export function SetupSection() {
  return (
    <section id="setup" className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-black tracking-tight md:text-4xl" style={{ letterSpacing: "-0.02em" }}>
            Add DroomDroom with two lines of code
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
            DroomDroom is a customizable JavaScript/HTML snippet that you can embed on any page.
          </p>
        </div>

        {/* Step 1 */}
        <div className="mb-8 text-center">
          <p className="mb-3 text-muted-foreground">
            <strong>Step 1:</strong> Add the JavaScript to the{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-sm">&lt;body&gt;</code>{" "}
            of your page:
          </p>
          <pre
            style={{
              ...codeStyle,
              width: "50%",
              marginLeft: "auto",
              marginRight: "auto",
              maxWidth: "650px",
              marginTop: "1rem",
            }}
          >
            <code>{`<script src="https://droomdroom.com/scripts/1.0.0/droomdroom.js"></script>`}</code>
          </pre>
        </div>

        {/* Step 2 label */}
        <div className="mb-6 text-center">
          <p className="text-muted-foreground">
            <strong>Step 2:</strong> Choose a style and options:
          </p>
        </div>

        {/* Row 1: Light, Dark, Dark */}
        <div className="mb-10 grid grid-cols-1 gap-6 text-center md:grid-cols-3">
          {ROW_ONE.map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              {/* Live button */}
              <span {...item.buttonProps} />
              <h2 className="text-xl font-bold">{item.label}</h2>
              <pre style={codeStyle}>
                <code>{item.code}</code>
              </pre>
            </div>
          ))}
        </div>

        {/* Row 2: Custom Text, Custom Prompt, Custom Services */}
        <div className="mb-10 grid grid-cols-1 gap-6 text-center md:grid-cols-3">
          {ROW_TWO.map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <span {...item.buttonProps} />
              <h2 className="text-xl font-bold">{item.label}</h2>
              <pre style={codeStyle}>
                <code>{item.code}</code>
              </pre>
            </div>
          ))}
        </div>

        {/* Step 3 */}
        <div className="mt-8 text-center">
          <p className="mb-4 text-muted-foreground">
            <strong>Step 3:</strong> Enter Your Email for Updates:
          </p>
          <a
            href="https://forms.gle/RReL1B5otSPtMC6H8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:opacity-90"
            style={{ backgroundColor: "hsl(176 59% 43%)", maxWidth: "200px" }}
          >
            Subscribe to Updates
            <ChevronRight className="h-4 w-4" />
          </a>
          <p className="mt-3 text-sm text-muted-foreground">
            We&apos;ll send you updates when a new version is released.
          </p>
        </div>
      </div>
    </section>
  )
}
