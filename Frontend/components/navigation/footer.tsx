"use client"

import { Copyright } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t bg-black py-6 mt-12">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:text-left text-center">
          
          <p className="text-sm text-white flex gap-3 items-center">
            <Copyright /> {new Date().getFullYear()} Matrubhasha. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-sm text-white">
            <span className="hover:text-foreground cursor-default">
              Built with care
            </span>
          </div>

        </div>
      </div>
    </footer>
  )
}
