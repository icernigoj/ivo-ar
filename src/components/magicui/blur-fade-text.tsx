import { cn } from "@/lib/utils";

interface BlurFadeTextProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "p" | "span";
}

const BlurFadeText = ({
  text,
  className,
  delay = 0,
  as: Tag = "span",
}: BlurFadeTextProps) => (
  <Tag
    className={cn("blur-fade inline-block", className)}
    style={{ animationDelay: `${delay}s` }}
  >
    {text}
  </Tag>
);

export default BlurFadeText;
