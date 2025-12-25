"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { posters } from "@/lib/data"
import { useSearchParams } from "next/navigation"
import { Suspense, useState } from "react"
import Image from "next/image"

function OrderForm() {
  const searchParams = useSearchParams()
  const posterId = searchParams.get("poster")
  const selectedPoster = posters.find((p) => p.id === posterId)

  const [selectedSize, setSelectedSize] = useState("18x24")
  const [selectedPosterState, setSelectedPosterState] = useState(selectedPoster?.id || "")

  const sizes = [
    { name: "12x18", price: "$45" },
    { name: "18x24", price: "$65" },
    { name: "24x36", price: "$95" },
  ]

  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-5xl font-light tracking-tight sm:text-6xl">Order Your Poster</h1>
            <p className="mt-4 text-lg text-muted-foreground">Fill out the form below to place your order</p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Order Form */}
            <div className="space-y-8">
              <div className="space-y-4">
                <Label htmlFor="poster" className="text-base font-light">
                  Select Poster
                </Label>
                <select
                  id="poster"
                  value={selectedPosterState}
                  onChange={(e) => setSelectedPosterState(e.target.value)}
                  className="flex h-12 w-full border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="">Choose a poster...</option>
                  {posters.map((poster) => (
                    <option key={poster.id} value={poster.id}>
                      {poster.title} - {poster.location}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-4">
                <Label className="text-base font-light">Select Size</Label>
                <div className="grid grid-cols-3 gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size.name}
                      onClick={() => setSelectedSize(size.name)}
                      className={`border px-4 py-3 text-sm transition-colors ${
                        selectedSize === size.name
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:bg-muted"
                      }`}
                    >
                      <div>{size.name}"</div>
                      <div className="mt-1 text-xs">{size.price}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Label htmlFor="name" className="text-base font-light">
                  Full Name
                </Label>
                <Input id="name" placeholder="John Doe" className="h-12" />
              </div>

              <div className="space-y-4">
                <Label htmlFor="email" className="text-base font-light">
                  Email
                </Label>
                <Input id="email" type="email" placeholder="john@example.com" className="h-12" />
              </div>

              <div className="space-y-4">
                <Label htmlFor="address" className="text-base font-light">
                  Shipping Address
                </Label>
                <Textarea id="address" placeholder="123 Main St, City, State, ZIP" rows={4} />
              </div>

              <div className="space-y-4">
                <Label htmlFor="notes" className="text-base font-light">
                  Additional Notes (Optional)
                </Label>
                <Textarea id="notes" placeholder="Any special instructions or requests..." rows={3} />
              </div>

              <Button size="lg" className="w-full h-12">
                Place Order
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                By placing an order, you agree to our terms and conditions
              </p>
            </div>

            {/* Order Summary */}
            <div className="lg:sticky lg:top-24 lg:h-fit">
              <div className="border border-border bg-card p-6">
                <h2 className="text-2xl font-light tracking-tight">Order Summary</h2>

                {selectedPosterState && posters.find((p) => p.id === selectedPosterState) ? (
                  <div className="mt-6 space-y-6">
                    <div className="relative aspect-[11/17] overflow-hidden bg-muted">
                      <Image
                        src={posters.find((p) => p.id === selectedPosterState)?.image || ""}
                        alt={posters.find((p) => p.id === selectedPosterState)?.title || ""}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-light">{posters.find((p) => p.id === selectedPosterState)?.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {posters.find((p) => p.id === selectedPosterState)?.location}
                      </p>
                    </div>
                    <div className="space-y-2 border-t border-border pt-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Size</span>
                        <span>{selectedSize}"</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Price</span>
                        <span>{sizes.find((s) => s.name === selectedSize)?.price}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shipping</span>
                        <span>$12</span>
                      </div>
                      <div className="flex justify-between border-t border-border pt-2 font-light">
                        <span>Total</span>
                        <span>
                          $
                          {Number.parseInt(sizes.find((s) => s.name === selectedSize)?.price.replace("$", "") || "0") +
                            12}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 py-12 text-center">
                    <p className="text-sm text-muted-foreground">Select a poster to see order summary</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default function OrderPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <OrderForm />
    </Suspense>
  )
}
