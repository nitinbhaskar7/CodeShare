'use client'
import React from 'react'
import { useStreamVideoClient } from '@stream-io/video-react-sdk'
import { useRouter } from 'next/navigation';
export const useMeetingActions = () => {
    const client = useStreamVideoClient() ;
    const router = useRouter() ;
    const createInstantMeeting = async () => {
        if(!client) return null ;
        try {
            const id = crypto.randomUUID() ;
            const call = client.call("default" , id); 
            await call.getOrCreate({
                data : {
                    starts_at : new Date().toISOString(),
                    custom : {
                        description : "Instant Meeting",
                    },
                }
            }) ;
            router.push(`/meeting/${call.id}`) ;
        } catch (error) {
            console.error("Error creating instant meeting:", error);
            return null;
        }
    };

    const joinMeeting = async (meetingId: string) => {
        if(!client){
            // route to not found page
            router.push('/not-found') ;
            return ;
        }
        
        router.push(`/meeting/${meetingId}`) ;
    };

    return {
        createInstantMeeting,
        joinMeeting
    };
}

