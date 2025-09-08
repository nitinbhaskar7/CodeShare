'use client'
import { useUser } from '@clerk/nextjs'
import { useQuery } from 'convex/react'
import { api } from '@/../convex/_generated/api'
import React from 'react'

const useUserRole = () => {
    const {user} = useUser()
    const userData = useQuery(api.users.getUser , {clerkId : user?.id || ''} ) 
    // if it is loading then it will be undefined
    // if not found then null 
    const isLoading = userData === undefined ;

    return {
        isLoading,
        role : userData?.role 
    }
}

export default useUserRole
