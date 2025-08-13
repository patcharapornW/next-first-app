import Link from 'next/link'
import React from 'react'

export default function NavBarFac() {
  return (
    <nav>
        <div>
            <Link href="/faculty/artandsci">ArtSci</Link>
            <Link href="/faculty/business">Business</Link>
            <Link href="/faculty/engineer">Engineer</Link>
            <Link href="/faculty/law">Law</Link>
        </div>
    </nav>
  )
}
