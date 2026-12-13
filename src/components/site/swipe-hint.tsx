import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SwipeHintProps {
  visible: boolean;
  onAdvance: () => void;
  className?: string;
  compact?: boolean;
}

export function SwipeHint({ visible, onAdvance, className, compact = false }: SwipeHintProps) {
  return (
    <button
      type="button"
      onClick={onAdvance}
      disabled={!visible}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label="Swipe to see more"
      className={cn(
        "group type-meta inline-flex shrink-0 cursor-pointer items-center text-muted-foreground transition-[opacity,transform,color] duration-300 ease-out hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground",
        compact ? "gap-1" : "gap-1.5",
        visible
          ? "translate-x-0 opacity-100"
          : "pointer-events-none translate-x-1.5 opacity-0 motion-reduce:translate-x-0",
        className,
      )}
    >
      Swipe
      <ArrowRight
        className={cn(
          "transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transform-none",
          compact ? "size-3" : "size-3.5",
        )}
        aria-hidden
      />
    </button>
  );
}
