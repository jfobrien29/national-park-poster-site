import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { posters } from "@/lib/data"

export default function HomePage() {
  const featuredPosters = posters.slice(0, 6)

  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden topo-lines">
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="text-center">
              <h1 className="text-6xl font-light tracking-tight text-balance sm:text-7xl lg:text-8xl">
                Custom posters for your
                <br />
                <span className="font-normal">favorite places</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
                Transform your cherished memories into elegant, museum-quality posters. Each piece captures the essence
                of your favorite destinations with precision and beauty.
              </p>
              <div className="mt-10 flex items-center justify-center gap-4">
                <Button asChild size="lg" className="h-12 px-8">
                  <Link href="/gallery">Explore Gallery</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-8 bg-transparent">
                  <Link href="/order">Order Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Posters Grid */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-light tracking-tight sm:text-5xl">Featured Collection</h2>
            <p className="mt-4 text-muted-foreground">Discover our most popular destinations</p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:gap-8">
            {featuredPosters.map((poster) => (
              <Link
                key={poster.id}
                href={`/poster/${poster.id}`}
                className="group relative overflow-hidden bg-muted transition-transform hover:scale-[1.02]"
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
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/gallery">View All Posters</Link>
            </Button>
          </div>
        </section>

        {/* About Section */}
        <section className="border-t border-border bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="text-3xl font-light tracking-tight sm:text-4xl">Museum-Quality Printing</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Each poster is carefully crafted using archival-quality paper and inks. Our printing process ensures
                  vibrant colors and exceptional detail that will last for generations.
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-light tracking-tight sm:text-4xl">Sustainable Materials</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  We're committed to environmental responsibility. All our materials are sourced from sustainable
                  forests, and we use eco-friendly inks in our printing process.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
