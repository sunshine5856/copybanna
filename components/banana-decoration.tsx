import { cn } from "@/lib/utils"

interface BananaDecorationProps {
  className?: string
}

export function BananaDecoration({ className }: BananaDecorationProps) {
  return (
    <div className={cn("pointer-events-none select-none", className)}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path
          d="M75 20 C90 35, 85 65, 60 85 C45 95, 25 90, 15 75 C20 70, 30 75, 45 70 C65 60, 70 40, 75 20"
          fill="#FFE135"
          stroke="#E6C82E"
          strokeWidth="2"
        />
        <path d="M75 20 C72 25, 68 22, 70 18 C72 15, 77 17, 75 20" fill="#8B4513" />
      </svg>
    </div>
  )
}
