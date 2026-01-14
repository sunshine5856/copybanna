import { Button } from "@/components/ui/button"
import { BananaDecoration } from "@/components/banana-decoration"

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Banana decorations */}
      <BananaDecoration className="absolute top-20 left-10 w-24 h-24 rotate-[-20deg] opacity-60" />
      <BananaDecoration className="absolute top-40 right-20 w-32 h-32 rotate-[15deg] opacity-50" />
      <BananaDecoration className="absolute bottom-20 left-1/4 w-20 h-20 rotate-[45deg] opacity-40" />

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-banana/10 via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-banana/20 text-banana-dark px-4 py-2 rounded-full text-sm font-medium">
            <span>🍌</span>
            <span>The AI model that outperforms Flux Kontext</span>
            <a href="#editor" className="text-banana-dark hover:underline">
              Try Now →
            </a>
          </div>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-center text-foreground mb-6 text-balance">Nano Banana</h1>

        <p className="text-xl text-muted-foreground text-center max-w-3xl mx-auto mb-10 text-balance leading-relaxed">
          Transform any image with simple text prompts. Nano Banana&apos;s advanced model delivers consistent character
          editing and scene preservation that surpasses Flux Kontext. Experience the future of AI image editing.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button
            size="lg"
            className="bg-banana hover:bg-banana-dark text-banana-foreground font-semibold px-8 py-6 text-lg"
          >
            <span>Start Editing</span>
            <span className="ml-2">🍌</span>
          </Button>
          <Button size="lg" variant="outline" className="px-8 py-6 text-lg bg-transparent" asChild>
            <a href="#showcase">View Examples</a>
          </Button>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3">
          <span className="px-4 py-2 bg-secondary rounded-full text-sm text-secondary-foreground">
            One-shot editing
          </span>
          <span className="px-4 py-2 bg-secondary rounded-full text-sm text-secondary-foreground">
            Multi-image support
          </span>
          <span className="px-4 py-2 bg-secondary rounded-full text-sm text-secondary-foreground">
            Natural language
          </span>
        </div>
      </div>
    </section>
  )
}
