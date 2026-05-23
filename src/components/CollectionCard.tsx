import { TitleWithChildren, Title } from "@/hooks/useTitles";
import { Disc3, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  collection: TitleWithChildren;
  expanded: boolean;
  onToggle: () => void;
};

export function CollectionCard({ collection, expanded, onToggle }: Props) {
  const children = [...collection.children].sort(
    (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || (a.year ?? 0) - (b.year ?? 0)
  );
  const watchedCount = children.filter((c) => c.watched).length;
  const previewCovers: (Title | null)[] = [
    children[0] ?? null,
    children[1] ?? null,
    children[2] ?? null,
  ];
  const extra = Math.max(0, children.length - 3);

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      className="group block w-full text-left animate-fade-in"
    >
      {/* Fixed 3-slot poster row keeps every tile the same height */}
      <div className="relative grid grid-cols-3 gap-1.5 mb-2.5">
        {previewCovers.map((c, i) => (
          <div
            key={c?.id ?? `empty-${i}`}
            className="aspect-[2/3] bg-secondary/40 rounded overflow-hidden"
          >
            {c?.cover_url ? (
              <img
                src={c.cover_url}
                alt={c.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                loading="lazy"
              />
            ) : c ? (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <Disc3 className="w-6 h-6" />
              </div>
            ) : null}
          </div>
        ))}
        {extra > 0 && (
          <span className="absolute bottom-1 right-1 text-[10px] font-medium px-1.5 py-0.5 rounded bg-background/80 text-foreground backdrop-blur-sm">
            +{extra}
          </span>
        )}
      </div>

      <h3 className="font-display text-sm font-semibold text-foreground leading-tight group-hover:text-gold transition-colors">
        {collection.title}
      </h3>
      <div className="mt-0.5 text-xs text-muted-foreground/70 flex items-center gap-1.5">
        <span>{children.length} {children.length === 1 ? "title" : "titles"}</span>
        {watchedCount > 0 && (
          <>
            <span className="opacity-50">·</span>
            <span>{watchedCount} watched</span>
          </>
        )}
        <ChevronDown
          className={cn(
            "w-3 h-3 ml-auto text-muted-foreground/50 transition-transform",
            expanded && "rotate-180 text-gold"
          )}
        />
      </div>
    </button>
  );
}
