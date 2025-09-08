'use client'
import React from 'react'

import useUserRole from '@/hooks/useUserRole'
import { useRouter } from 'next/navigation'
import InterviewScheduler from '@/components/InterviewScheduler'
const page = () => {
    const router = useRouter() ;
    const {isLoading , role} = useUserRole() ;

    if(isLoading) {
        return <div>Loading...</div>
    }
    if(role !== 'interviewer'){
        router.push('/') ;
    }
  return <InterviewScheduler/>
}

export default page
