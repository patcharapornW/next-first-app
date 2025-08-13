import NavBarFac from '@/components/NavBarFac';
import React from 'react'

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
        <NavBarFac />
        <hr />
      <h1 className='text-2xl text-center font-bold text-red-800'>
        FACULTY
        <br />
      </h1>
      {children}
    </div>
  )
}
