import { useState } from "react";
import { TitleWithChildren } from "@/hooks/useTitles";
import { MediaBadge } from "./MediaBadge";
import { MetadataTag } from "./MetadataTag";
import { ChevronDown, Pencil, Trash2, Disc3 } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  collection: TitleWithChildren;
  isOwner?: boolean;
  onEdit?: (title: TitleWithChildren) => void;
  onDelete?: (id: string) => void;
};

export function CollectionCard({ collection, isOwner, onEdit, onDelete }: Props) {
  const [expanded, setExpanded] = useState(false);
  const children = [...collection.children].sort(
    (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || (a.year ?? 0) - (b.year ?? 0)
  );
  const watchedCount = children.filter((c) => c.watched).length;
  const previewCovers = children.slice(0, 3);

  return (
    <div className="group animate-fade-in">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className="block w-full text-left"
      >
        {/* Poster row */}
        <div className="relative flex gap-1.5 mb-2.5 rounded overflow-hidden">
          {previewCovers.length > 0 ? (
            previewCovers.map((c) => (
              <div key={c.id} className="flex-1 aspect-[2/3] bg-secondary overflow-hidden">
                {c.cover_url ? (
                  <img
                    src={c.cover_url}
                    alt={c.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <Disc3 className="w-6 h-6" />
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="flex-1 aspect-[2/3] bg-secondary flex items-center justify-center text-muted-foreground">
              <Disc3 className="w-6 h-6" />
            </div>
          )}
          {children.length > previewCovers.length && (
            <span className="absolute bottom-1 right-1 text-[10px] font-medium px-1.5 py-0.5 rounded bg-background/80 text-foreground backdrop-blur-sm">
              +{children.length - previewCovers.length}
            </span>
          )}
        </div>

        {/* Title + meta */}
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
              expanded && "rotate-180"
            )}
          />
        </div>
      </button>

      {/* Expanded: full info about children */}
      {expanded && (
        <div className="col-span-full mt-3 mb-2 bg-card border border-border rounded-md p-4 animate-fade-in">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-display text-sm font-semibold text-foreground">
              {collection.title}{" "}
              <span className="text-muted-foreground font-normal">— {children.length} {children.length === 1 ? "title" : "titles"}</span>
            </h4>
            {isOwner && (
              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => { e.stopPropagation(); onEdit?.(collection); }}
                  aria-label={`Edit ${collection.title}`}
                  className="p-1.5 rounded-md text-muted-foreground hover:text-gold transition-colors"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onDelete?.(collection.id); }}
                  aria-label={`Delete ${collection.title}`}
                  className="p-1.5 rounded-md text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="space-y-2">
            {children.map((child) => (
              <div
                key={child.id}
                className="bg-background/40 border border-border rounded-md p-3 group/child"
              >
                <div className="flex items-start gap-3">
                  {child.cover_url && (
                    <img
                      src={child.cover_url}
                      alt={child.title}
                      className="w-14 h-20 rounded object-cover shrink-0 shadow-sm"
                      loading="lazy"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <MediaBadge type={child.media_type} />
                      {child.region && (
                        <span className="text-[11px] font-medium px-1.5 py-0.5 rounded bg-secondary text-secondary-foreground">
                          {child.region}
                        </span>
                      )}
                      {child.spine_number && (
                        <span className="text-[11px] font-mono text-gold">#{child.spine_number}</span>
                      )}
                      {child.watched && (
                        <span className="text-[10px] uppercase tracking-wider text-gold/80">Watched</span>
                      )}
                    </div>
                    <h5 className="font-display text-base font-medium text-foreground truncate">
                      {child.title}
                    </h5>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
                      {child.year && <span>{child.year}</span>}
                      {child.year && child.director && <span>·</span>}
                      {child.director && <span className="truncate">{child.director}</span>}
                      {child.runtime && (
                        <>
                          <span>·</span>
                          <span>{child.runtime} min</span>
                        </>
                      )}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-4 gap-y-1.5 mt-2">
                      <MetadataTag label="Video" value={child.video_quality} />
                      <MetadataTag label="HDR" value={child.hdr_type} />
                      <MetadataTag label="Audio" value={child.audio_type} />
                      <MetadataTag label="Package" value={child.package_type} />
                      <MetadataTag label="Publisher" value={child.publisher} />
                    </div>
                  </div>
                  {isOwner && (
                    <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover/child:opacity-100">
                      <button
                        onClick={(e) => { e.stopPropagation(); onEdit?.({ ...child, children: [] }); }}
                        aria-label={`Edit ${child.title}`}
                        className="p-1.5 rounded-md text-muted-foreground hover:text-gold transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); onDelete?.(child.id); }}
                        aria-label={`Delete ${child.title}`}
                        className="p-1.5 rounded-md text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
