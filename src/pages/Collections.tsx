import { useState, useMemo } from "react";
import { useTitlesGrouped, useDeleteTitle, type TitleWithChildren, type Title } from "@/hooks/useTitles";
import { useAuth } from "@/hooks/useAuth";
import { PageMeta } from "@/components/PageMeta";
import { CollectionCard } from "@/components/CollectionCard";
import { CollectionExpandedPanel } from "@/components/CollectionExpandedPanel";
import { TitleFormDialog } from "@/components/TitleFormDialog";
import { Input } from "@/components/ui/input";
import { Layers, Search } from "lucide-react";
import { toast } from "sonner";
import { sortableTitle } from "@/lib/utils";

const Collections = () => {
  const { user } = useAuth();
  const { data: titles, isLoading } = useTitlesGrouped();
  const deleteTitle = useDeleteTitle();
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editTitle, setEditTitle] = useState<Title | null>(null);
  const [editHasChildren, setEditHasChildren] = useState(false);
  const [parentId, setParentId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const collections = useMemo(() => {
    return titles
      .filter((t) => t.children.length > 0)
      .filter(
        (t) =>
          t.title.toLowerCase().includes(search.toLowerCase()) ||
          t.children.some((c) => c.title.toLowerCase().includes(search.toLowerCase()))
      )
      .sort((a, b) => sortableTitle(a.title).localeCompare(sortableTitle(b.title)));
  }, [titles, search]);

  const totalDiscs = collections.reduce((sum, c) => sum + c.children.length, 0);

  const handleEdit = (title: TitleWithChildren) => {
    setEditTitle(title);
    setEditHasChildren((title.children?.length ?? 0) > 0);
    setParentId(title.parent_id ?? null);
    setFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTitle.mutateAsync(id);
      toast.success("Title deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <>
      <PageMeta
        title="Collections — Physical Media Vault"
        description="Browse box sets and multi-disc collections in the vault, with expandable leaves revealing each disc."
        path="/collections"
      />
      <div className="text-center mb-10">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-2 inline-flex items-center justify-center gap-2">
          <Layers className="w-8 h-8 md:w-10 md:h-10 text-gold" />
          <span><span className="text-gold">Collections</span></span>
        </h1>
        <p className="text-muted-foreground text-base max-w-lg mx-auto">
          Box sets and multi-disc collections. Click a tile to expand and reveal the individual discs inside.
        </p>
        <div className="flex items-center justify-center gap-6 mt-5 text-sm flex-wrap">
          <span className="text-muted-foreground">{collections.length} {collections.length === 1 ? "collection" : "collections"}</span>
          <span className="text-border opacity-50">•</span>
          <span className="text-muted-foreground/60">{totalDiscs} discs</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search collections or titles within..."
            className="pl-10"
          />
        </div>
      </div>

      {isLoading ? (
        <p className="text-center text-muted-foreground">Loading...</p>
      ) : collections.length === 0 ? (
        <p className="text-center text-muted-foreground">No collections found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-8 max-w-6xl mx-auto">
          {collections.map((t) => (
            <>
              <CollectionCard
                key={t.id}
                collection={t}
                expanded={expandedId === t.id}
                onToggle={() => setExpandedId(expandedId === t.id ? null : t.id)}
              />
              {expandedId === t.id && (
                <CollectionExpandedPanel
                  key={`${t.id}-panel`}
                  collection={t}
                  isOwner={!!user}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onClose={() => setExpandedId(null)}
                />
              )}
            </>
          ))}
        </div>
      )}

      {user && (
        <TitleFormDialog
          open={formOpen}
          onOpenChange={setFormOpen}
          editTitle={editTitle}
          parentId={parentId}
          hasChildren={editHasChildren}
        />
      )}
    </>
  );
};

export default Collections;
