import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BananaDecoration } from "@/components/banana-decoration"

const showcaseItems = [
  {
    image: "/ai-generated-majestic-mountain-landscape-with-snow.jpg",
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with Nano Banana's optimized neural engine",
  },
  {
    image: "/ai-generated-beautiful-garden-with-flowers-and-tre.jpg",
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds using Nano Banana technology",
  },
  {
    image: "/ai-generated-tropical-beach-sunset-paradise.jpg",
    title: "Real-time Beach Synthesis",
    description: "Nano Banana delivers photorealistic results at lightning speed",
  },
  {
    image: "/ai-generated-northern-lights-aurora-borealis-sky.jpg",
    title: "Rapid Aurora Generation",
    description: "Advanced effects processed instantly with Nano Banana AI",
  },
]

export function ShowcaseSection() {
  return (
    <section id="showcase" className="py-20 bg-secondary/30 relative overflow-hidden">
      <BananaDecoration className="absolute -top-10 -right-10 w-40 h-40 rotate-[30deg] opacity-30" />
      <BananaDecoration className="absolute -bottom-10 -left-10 w-36 h-36 rotate-[-15deg] opacity-25" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-sm font-semibold text-banana-dark uppercase tracking-wide mb-2">Showcase</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Lightning-Fast AI Creations</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">See what Nano Banana generates in milliseconds</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="overflow-hidden border border-border hover:shadow-xl transition-all group">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-banana text-banana-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    🍌 Nano Banana Speed
                  </span>
                </div>
              </div>
              <CardContent className="p-5">
                <h4 className="font-semibold text-foreground text-lg mb-1">{item.title}</h4>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Experience the power of Nano Banana yourself</p>
          <Button asChild className="bg-banana hover:bg-banana-dark text-banana-foreground font-semibold">
            <a href="#editor">Try Nano Banana Generator</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
