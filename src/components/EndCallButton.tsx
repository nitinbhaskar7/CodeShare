import { useCall, useCallStateHooks } from '@stream-io/video-react-sdk';
import { useMutation, useQuery } from 'convex/react';
import { useRouter } from 'next/navigation';
import React from 'react'
import { api } from '../../convex/_generated/api';
import { Button } from './ui/button';

const EndCallButton = () => {
    const call = useCall() ;
    const router = useRouter() ;
    const {useLocalParticipant} = useCallStateHooks() ;
    const localParticipant = useLocalParticipant() ;
    
    const updateInterviewStatus = useMutation(api.interviews.updateInterviewStatus)

    const interview = useQuery(api.interviews.getInterviewByStreamCallId, {
        streamCallId: call?.id || ''
    })
    
    if(!call || !localParticipant || !interview) return null ; 

    const isMeetingOwner = localParticipant?.userId === call.state.createdBy?.id
    if(!isMeetingOwner) return null ;

    const endCallHandler = async ()=>{
        try {
          await call.endCall() ;
          await updateInterviewStatus({
            interviewId: interview._id,
            status: 'completed'
          })

          router.push('/')
        } catch (error) {
          console.log('Error ending call: ', error) ;
        }
    }

  return (
  <Button onClick={endCallHandler} variant='destructive' className='ml-2'>
    End Call
  </Button>
  )
}

export default EndCallButton
