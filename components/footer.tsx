import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-light tracking-wide">OBOC Posters</h3>
            <p className="mt-4 text-sm text-muted-foreground">Custom posters for your favorite places</p>
          </div>
          <div>
            <h4 className="text-sm font-light tracking-wide">Links</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/gallery" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/order" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Order
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-light tracking-wide">Contact</h4>
            <p className="mt-4 text-sm text-muted-foreground">hello@obocposters.com</p>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} OBOC Posters. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
