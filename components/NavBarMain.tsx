import Link from 'next/link'
import React from 'react'

export default function NavBarMain() {
  return (
    <nav>
        <div className='flex justify-center gap-4 bg-pink-300 p-5'>
            <Link href="/">HOME</Link>
            <Link href="/about">ABOUT</Link>
            <Link href="/contact">CONTACT</Link>
            <Link href="/faculty/artandsci">ArtAndSci</Link>
        </div>
    </nav>
  )
}
