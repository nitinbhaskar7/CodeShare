"use client"
import MeetingRoom from "@/components/MeetingRoom"
import MeetingSetup from "@/components/MeetingSetup"
import useGetCallById from "@/hooks/useGetCallById"
import { useUser } from "@clerk/nextjs"
import { StreamCall, StreamTheme } from "@stream-io/video-react-sdk"
import { useParams } from "next/navigation"
import { useState } from "react"

export default function MeetingPage() {
  const { id } = useParams()
  const { user, isLoaded}= useUser() // Ensure user is loaded

  const [isSetupComplete, setIsSetupComplete] = useState(false)
  const {call , isCallLoading} =  useGetCallById(id as string) ;

    if (!isLoaded || isCallLoading) {
        return <div>Loading...</div>
    }
    if(!call) {
        return <div>Call not found</div>
    }

  return (
  <>
  
  <StreamCall call={call}>
    <StreamTheme>
        {
          isSetupComplete == false? (<MeetingSetup onComplete={() => setIsSetupComplete(true)}  />) : (<MeetingRoom  />)
        }
    </StreamTheme>
  </StreamCall>
        </>
  )
}