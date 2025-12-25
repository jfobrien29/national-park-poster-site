import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { posters } from "@/lib/data"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { MapPin, Mountain } from "lucide-react"

export async function generateStaticParams() {
  return posters.map((poster) => ({
    id: poster.id,
  }))
}

export default async function PosterDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const poster = posters.find((p) => p.id === id)

  if (!poster) {
    notFound()
  }

  const relatedPosters = posters.filter((p) => p.id !== id && p.category === poster.category).slice(0, 3)

  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-[11/17] overflow-hidden bg-muted">
              <Image
                src={poster.image || "/placeholder.svg"}
                alt={poster.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center">
              <div className="inline-block">
                <span className="text-xs font-light tracking-wider text-muted-foreground uppercase">
                  {poster.category}
                </span>
              </div>
              <h1 className="mt-4 text-5xl font-light tracking-tight sm:text-6xl">{poster.title}</h1>
              <p className="mt-2 flex items-center gap-2 text-xl text-muted-foreground">
                <MapPin size={20} />
                {poster.location}
              </p>

              <div className="mt-8 space-y-4 border-t border-border pt-8">
                {poster.coordinates && (
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="mt-0.5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-light tracking-wide">Coordinates</p>
                      <p className="text-sm text-muted-foreground">{poster.coordinates}</p>
                    </div>
                  </div>
                )}
                {poster.elevation && (
                  <div className="flex items-start gap-3">
                    <Mountain size={20} className="mt-0.5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-light tracking-wide">Elevation</p>
                      <p className="text-sm text-muted-foreground">{poster.elevation}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 space-y-4">
                <h3 className="text-sm font-light tracking-wide">Available Sizes</h3>
                <div className="flex flex-wrap gap-3">
                  {["12x18", "18x24", "24x36"].map((size) => (
                    <button
                      key={size}
                      className="border border-border px-4 py-2 text-sm transition-colors hover:bg-muted"
                    >
                      {size}"
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex gap-4">
                <Button asChild size="lg" className="flex-1">
                  <Link href={`/order?poster=${poster.id}`}>Order This Poster</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/gallery">Back to Gallery</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Related Posters */}
        {relatedPosters.length > 0 && (
          <section className="border-t border-border bg-muted/30">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
              <h2 className="mb-8 text-3xl font-light tracking-tight">Similar Destinations</h2>
              <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:gap-8">
                {relatedPosters.map((relatedPoster) => (
                  <Link
                    key={relatedPoster.id}
                    href={`/poster/${relatedPoster.id}`}
                    className="group relative overflow-hidden bg-muted transition-all hover:shadow-lg"
                  >
                    <div className="aspect-[11/17]">
                      <Image
                        src={relatedPoster.image || "/placeholder.svg"}
                        alt={relatedPoster.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <h3 className="text-sm font-light tracking-wide text-white">{relatedPoster.title}</h3>
                      <p className="text-xs text-white/70">{relatedPoster.location}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
