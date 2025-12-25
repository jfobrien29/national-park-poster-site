import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { posters } from "@/lib/data"
import Link from "next/link"
import Image from "next/image"

export default function GalleryPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-5xl font-light tracking-tight sm:text-6xl">Gallery</h1>
            <p className="mt-4 text-lg text-muted-foreground">Explore our complete collection of iconic destinations</p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
            {posters.map((poster) => (
              <Link
                key={poster.id}
                href={`/poster/${poster.id}`}
                className="group relative overflow-hidden bg-muted transition-all hover:shadow-lg"
              >
                <div className="aspect-[11/17]">
                  <Image
                    src={poster.image || "/placeholder.svg"}
                    alt={poster.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <h3 className="text-sm font-light tracking-wide text-white">{poster.title}</h3>
                  <p className="text-xs text-white/70">{poster.location}</p>
                  <span className="mt-1 inline-block text-xs text-white/60">{poster.category}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
