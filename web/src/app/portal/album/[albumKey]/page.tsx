import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { listSmugMugAlbumMedia } from "@/lib/smugmug";
import { PortalGallery } from "./PortalGallery";
import Link from "next/link";
import type { Metadata } from "next";

export const revalidate = 0; // Dynamic rendering to prevent static compile issues on user auth page

type PageProps = {
  params: Promise<{ albumKey: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { albumKey } = await params;
  return {
    title: `Asset Delivery Package (${albumKey}) | Invision Portal`,
    description: "Securely review and download your photography, video, and 3D scanning project files.",
    robots: { index: false, follow: false },
  };
}

export default async function AlbumPortalPage({ params }: PageProps) {
  const { albumKey } = await params;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/portal/login");
  }

  // 1. Verify that the client or linked developer is authorized to access this specific album key
  const { data: albumRecords } = await supabase
    .from("client_albums")
    .select("album_name, profile_id")
    .eq("album_key", albumKey)
    .limit(1);

  const albumRecord = albumRecords?.[0];

  if (!albumRecord) {
    // If not authorized or record doesn't exist, redirect back to the portal dashboard
    redirect("/portal");
  }

  const isOwner = albumRecord.profile_id === user.id;
  let isAuthorizedDev = false;

  if (!isOwner) {
    const { data: linkRecords } = await supabase
      .from("client_developers")
      .select("id")
      .eq("developer_id", user.id)
      .eq("client_id", albumRecord.profile_id)
      .limit(1);

    isAuthorizedDev = !!linkRecords && linkRecords.length > 0;
  }

  if (!isOwner && !isAuthorizedDev) {
    redirect("/portal");
  }

  // 2. Fetch the album files from SmugMug
  let mediaList: any[] = [];
  let fetchError: string | null = null;

  try {
    const result = await listSmugMugAlbumMedia({
      albumKey,
      count: 200,
      media: "all",
      revalidateSeconds: 300,
    });
    mediaList = result.media;
  } catch (error) {
    console.error("SmugMug fetch error on portal:", error);
    fetchError = error instanceof Error ? error.message : "Failed to load album assets from SmugMug.";
  }

  return (
    <div className="bg-ink-raised min-h-screen selection:bg-[var(--brand-creative)] selection:text-white pb-32">
      {/* Editorial Header */}
      <header className="relative pt-32 pb-16 px-6 sm:px-10 lg:px-16 border-b border-line bg-ink-high/60">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb / Navigation */}
          <div className="flex items-center gap-3 text-xs text-subtle font-semibold uppercase tracking-wider mb-8">
            <Link href="/portal" className="hover:text-bone transition-colors">
              Portal
            </Link>
            <span>/</span>
            <span className="text-[var(--brand-creative)] truncate max-w-[180px] sm:max-w-none">
              {albumRecord.album_name}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-[var(--brand-creative)]">
                  Deliverable Package
                </span>
              </div>

              <h1 className="mt-8 font-serif text-[clamp(2rem,5vw,3.5rem)] leading-[0.9] tracking-tighter text-bone uppercase">
                {albumRecord.album_name}
              </h1>
            </div>

            <Link
              href="/portal"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-ink-raised hover:bg-ink-high px-6 py-3 text-xs font-bold uppercase tracking-wider text-bone transition-colors active:scale-[0.98]"
            >
              ← Back to portal
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 mt-16">
        {fetchError ? (
          <div className="rounded-2xl bg-red-500/10 p-6 text-center max-w-xl mx-auto border border-red-500/30">
            <h3 className="text-sm font-bold text-red-200 uppercase tracking-wider">Failed to load deliverables</h3>
            <p className="mt-2 text-xs text-red-300 leading-relaxed font-medium">{fetchError}</p>
            <p className="mt-4 text-[10px] text-subtle">Please refresh the page or try again in a few moments.</p>
          </div>
        ) : (
          <PortalGallery media={mediaList} albumName={albumRecord.album_name} />
        )}
      </main>
    </div>
  );
}
