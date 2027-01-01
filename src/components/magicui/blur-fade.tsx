import { cn } from "@/lib/utils";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const BlurFade = ({ children, className, delay = 0 }: BlurFadeProps) => (
  <div
    className={cn("blur-fade", className)}
    style={{ animationDelay: `${delay}s` }}
  >
    {children}
  </div>
);

export default BlurFade;
