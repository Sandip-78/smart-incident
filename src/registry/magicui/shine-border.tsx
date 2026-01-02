import * as React from "react"

import { cn } from "@/lib/utils"

type ShineBorderProps = React.HTMLAttributes<HTMLDivElement> & {
  shineColor?: string | string[]
  borderWidth?: number
  duration?: number
}

export function ShineBorder({
  className,
  shineColor = ["#A07CFE", "#FE8FB5", "#FFBE7B"],
  borderWidth = 1,
  duration = 4,
  ...props
}: ShineBorderProps) {
  const colors = Array.isArray(shineColor) ? shineColor : [shineColor]

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-10 rounded-[inherit]",
        className,
      )}
      style={{
        padding: borderWidth,
        WebkitMask:
          "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
      }}
      {...props}
    >
      <div
        className="h-full w-full rounded-[inherit] opacity-80"
        style={{
          backgroundImage: `conic-gradient(from 0deg, ${colors.join(", ")})`,
          animation: `spin ${duration}s linear infinite`,
        }}
      />
    </div>
  )
}
