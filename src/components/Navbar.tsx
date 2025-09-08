'use client'
import { SignedIn, SignedOut, RedirectToSignIn, UserButton } from '@clerk/nextjs'
import React from 'react'
import DashboardBtn from './DashboardBtn'
import { ModeToggle } from './ModeToggle'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div className='w-full h-16  flex items-center px-4 justify-between'>
        <Link href={'/'}>
             <h1 className='text-2xl font-bold'>CodeShare</h1>
        </Link>

        <SignedOut>
            <RedirectToSignIn />
        
        </SignedOut>
        <div className='flex gap-4 items-center'>

        <ModeToggle />
        <SignedIn>
            <div className='ml-auto'>
                <UserButton />
        <DashboardBtn />
            </div>
        </SignedIn>
        </div>
      
    </div>
  )
}

export default Navbar
