'use client'
import useUserRole from '@/hooks/useUserRole';
import Link from 'next/link';
import React from 'react'
import { Button } from './ui/button';

const DashboardBtn = () => {
    const {isLoading, role} = useUserRole() ;

    if(isLoading || role !== 'interviewer') {
        return null ;
    }

  return (
   <Link href={'/dashboard'} >
      <Button variant='ghost' className='text-white' >
      Dashboard
      </Button>
   </Link>
  )
}

export default DashboardBtn
