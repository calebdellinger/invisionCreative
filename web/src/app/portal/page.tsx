import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { listSmugMugAlbumMedia } from "@/lib/smugmug";
import { SignOutButton } from "./SignOutButton";
import { ChangePasswordModal } from "./ChangePasswordModal";
import Link from "next/link";

export const revalidate = 0; // Disable caching to ensure fresh profile/album fetching

async function getAlbumThumbnail(albumKey: string): Promise<string | null> {
  try {
    const result = await listSmugMugAlbumMedia({
      albumKey,
      count: 1,
      media: "all",
      revalidateSeconds: 300,
    });
    if (result.media.length > 0) {
      return result.media[0].imageUrl || result.media[0].thumbnailUrl || null;
    }
  } catch (e) {
    console.error(`Failed to fetch cover image for album ${albumKey}:`, e);
  }
  return null;
}

export default async function PortalDashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/portal/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("company_name")
    .eq("id", user.id)
    .single();

  // 1. Fetch albums directly belonging to the logged-in user
  const { data: directAlbums } = await supabase
    .from("client_albums")
    .select("*, profiles(company_name)")
    .eq("profile_id", user.id);

  // 2. Fetch client IDs mapped to this developer user
  const { data: clientLinks } = await supabase
    .from("client_developers")
    .select("client_id")
    .eq("developer_id", user.id);

  let developerAlbums: any[] = [];
  if (clientLinks && clientLinks.length > 0) {
    const clientIds = clientLinks.map((link) => link.client_id);
    const { data: devAlbums } = await supabase
      .from("client_albums")
      .select("*, profiles(company_name)")
      .in("profile_id", clientIds);
    developerAlbums = devAlbums || [];
  }

  // 3. Combine and filter out duplicates
  const allAlbums = [...(directAlbums || []), ...developerAlbums];
  const uniqueAlbumsMap = new Map();
  allAlbums.forEach((album) => {
    uniqueAlbumsMap.set(album.album_key, album);
  });
  const uniqueAlbums = Array.from(uniqueAlbumsMap.values());

  // Sort combined list by created_at descending
  uniqueAlbums.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  const clientName = profile?.company_name || user.email?.split("@")[0] || "Client";

  // Fetch cover thumbnails in parallel
  const albumsWithCovers = uniqueAlbums
    ? await Promise.all(
        uniqueAlbums.map(async (album) => {
          const coverUrl = await getAlbumThumbnail(album.album_key);
          return { ...album, coverUrl };
        })
      )
    : [];

  return (
    <div className="bg-ink-raised min-h-screen selection:bg-[var(--brand-creative)] selection:text-white pb-32">
      {/* Portal Header */}
      <header className="relative pt-32 pb-16 px-6 sm:px-10 lg:px-16 border-b border-line bg-ink-high/60">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-[var(--brand-creative)]">
                Invision Portal
              </span>
              <div className="h-px w-12 bg-line-strong" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-subtle">
                Asset Packages
              </span>
            </div>

            <h1 className="mt-8 font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.9] tracking-tighter text-bone uppercase">
              Welcome back,<br />
              <span className="italic text-[var(--brand-creative)]">{clientName}</span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted font-medium">
              Review and download your project files below. All SmugMug links and controls are white-labeled, enabling direct downloads from our platform.
            </p>
          </div>

          <div className="flex items-center gap-4 self-start md:self-end">
            <Link 
              href="/" 
              className="text-xs font-bold uppercase tracking-wider text-muted hover:text-bone transition-colors"
            >
              Back to site
            </Link>
            <span className="text-zinc-200">|</span>
            <ChangePasswordModal />
            <span className="text-zinc-200">|</span>
            <SignOutButton />
          </div>
        </div>
      </header>

      {/* Main Albums Grid */}
      <main className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 mt-20">
        {albumsWithCovers.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-line p-16 text-center max-w-2xl mx-auto">
            <svg className="mx-auto h-12 w-12 text-subtle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <h3 className="mt-4 text-sm font-bold text-bone uppercase tracking-wider">No packages available</h3>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              No media packages have been assigned to your portal account yet. Please contact your Invision project manager or editor to link your deliverables.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {albumsWithCovers.map((album) => {
              const isOwnAlbum = album.profile_id === user.id;
              const profileData = Array.isArray(album.profiles)
                ? album.profiles[0]
                : album.profiles;
              const displayClientName = !isOwnAlbum && profileData?.company_name
                ? profileData.company_name
                : null;

              return (
                <Link
                  key={album.id}
                  href={`/portal/album/${album.album_key}`}
                  className="group relative flex flex-col justify-end aspect-16/10 rounded-2xl overflow-hidden border border-line bg-ink-high hover:border-line-strong transition-all hover:shadow-lg duration-300"
                >
                  {/* Cover Image Background */}
                  {album.coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={album.coverUrl}
                      alt={album.album_name}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900 to-zinc-800" />
                  )}

                  {/* Dark Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 transition-opacity group-hover:opacity-90" />

                  {/* Album Metadata Card Content */}
                  <div className="relative p-6 z-10 text-white">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-[8px] font-bold uppercase tracking-widest bg-[var(--brand-creative)] text-white px-2 py-0.5 rounded-full">
                        Delivery
                      </span>
                      {displayClientName && (
                        <span className="text-[8px] font-bold uppercase tracking-widest bg-black/50 text-zinc-100 px-2 py-0.5 rounded-full">
                          {displayClientName}
                        </span>
                      )}
                      <span className="text-[9px] text-subtle font-semibold tracking-wider">
                        {new Date(album.created_at).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-medium tracking-tight uppercase leading-snug">
                      {album.album_name}
                    </h3>

                    <div className="mt-4 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-subtle group-hover:text-white transition-colors">
                      <span>Explore deliverables</span>
                      <span>→</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
