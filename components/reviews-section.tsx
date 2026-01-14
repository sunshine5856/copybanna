import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const reviews = [
  {
    name: "AIArtistPro",
    role: "Digital Creator",
    avatar: "AA",
    content:
      "This editor completely changed my workflow. The character consistency is incredible - miles ahead of Flux Kontext!",
    rating: 5,
  },
  {
    name: "ContentCreator",
    role: "UGC Specialist",
    avatar: "CC",
    content:
      "Creating consistent AI influencers has never been easier. It maintains perfect face details across edits!",
    rating: 5,
  },
  {
    name: "PhotoEditor",
    role: "Professional Editor",
    avatar: "PE",
    content: "One-shot editing is basically solved with this tool. The scene blending is so natural and realistic!",
    rating: 5,
  },
  {
    name: "DesignStudio",
    role: "Creative Agency",
    avatar: "DS",
    content:
      "We've replaced three different AI tools with Nano Banana. The speed and quality are unmatched in the industry.",
    rating: 5,
  },
  {
    name: "SocialMediaPro",
    role: "Marketing Manager",
    avatar: "SM",
    content: "Our content production speed increased 10x. The natural language understanding is incredibly intuitive.",
    rating: 5,
  },
  {
    name: "TechReviewer",
    role: "AI Enthusiast",
    avatar: "TR",
    content: "After testing dozens of AI editors, Nano Banana is the clear winner. The banana branding is fun too! 🍌",
    rating: 5,
  },
]

export function ReviewsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-sm font-semibold text-banana-dark uppercase tracking-wide mb-2">User Reviews</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Creators Are Saying</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <Card key={index} className="border border-border hover:border-banana/50 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="bg-banana/20">
                    <AvatarFallback className="bg-banana/20 text-banana-dark font-semibold">
                      {review.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-banana text-banana" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">&ldquo;{review.content}&rdquo;</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
