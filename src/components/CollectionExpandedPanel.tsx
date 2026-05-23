import { TitleWithChildren } from "@/hooks/useTitles";
import { MediaBadge } from "./MediaBadge";
import { MetadataTag } from "./MetadataTag";
import { Pencil, Trash2, X } from "lucide-react";

type Props = {
  collection: TitleWithChildren;
  isOwner?: boolean;
  onEdit?: (title: TitleWithChildren) => void;
  onDelete?: (id: string) => void;
  onClose: () => void;
};

export function CollectionExpandedPanel({ collection, isOwner, onEdit, onDelete, onClose }: Props) {
  const children = [...collection.children].sort(
    (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || (a.year ?? 0) - (b.year ?? 0)
  );

  return (
    <div className="col-span-full bg-card border border-border rounded-md p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
        <h4 className="font-display text-base font-semibold text-foreground">
          {collection.title}{" "}
          <span className="text-muted-foreground font-normal">
            — {children.length} {children.length === 1 ? "title" : "titles"}
          </span>
        </h4>
        <div className="flex items-center gap-1">
          {isOwner && (
            <>
              <button
                onClick={() => onEdit?.(collection)}
                aria-label={`Edit ${collection.title}`}
                className="p-1.5 rounded-md text-muted-foreground hover:text-gold transition-colors"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete?.(collection.id)}
                aria-label={`Delete ${collection.title}`}
                className="p-1.5 rounded-md text-muted-foreground hover:text-destructive transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          )}
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {children.map((child) => (
          <div
            key={child.id}
            className="bg-background/40 border border-border rounded-md p-4 group/child"
          >
            <div className="flex items-start gap-4">
              {child.cover_url && (
                <img
                  src={child.cover_url}
                  alt={child.title}
                  className="w-16 h-24 rounded object-cover shrink-0 shadow-sm"
                  loading="lazy"
                />
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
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
                <h5 className="font-display text-base font-medium text-foreground">
                  {child.title}
                </h5>
                <div className="flex items-center gap-2 mt-0.5 text-sm text-muted-foreground flex-wrap">
                  {child.year && <span>{child.year}</span>}
                  {child.year && child.director && <span>·</span>}
                  {child.director && <span>{child.director}</span>}
                  {child.runtime && (
                    <>
                      <span>·</span>
                      <span>{child.runtime} min</span>
                    </>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-2 mt-3">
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
                    onClick={() => onEdit?.({ ...child, children: [] })}
                    aria-label={`Edit ${child.title}`}
                    className="p-1.5 rounded-md text-muted-foreground hover:text-gold transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onDelete?.(child.id)}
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
  );
}
