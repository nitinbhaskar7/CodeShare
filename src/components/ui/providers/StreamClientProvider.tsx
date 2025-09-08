'use client'
import { streamTokenProvider } from "@/actions/stream.actions";
import { useUser } from "@clerk/nextjs";
import {
  StreamVideo,
  StreamVideoClient,
} from "@stream-io/video-react-sdk";

import React, { useMemo,useState, useEffect} from "react";


const StreamClientProvider = ({children} : {
    children: React.ReactNode
}) => {
    const [streamVideoClient, setStreamVideoClient] = useState<StreamVideoClient>();
    const {user , isLoaded} = useUser() ;
    useEffect(() => {
      if(!isLoaded || !user) return ;
     try {
         const client = new StreamVideoClient({
           apiKey: process.env.NEXT_PUBLIC_STREAM_API_KEY || "",
           user: { id: user.id, name: (user.firstName || "") + (user.lastName || "") ,
               image: user?.imageUrl
            },
           tokenProvider: streamTokenProvider,
         })
           setStreamVideoClient(client) ;
     } catch (error) {
       console.error("Error creating StreamVideoClient:", error);
     }

    }, [user, isLoaded])
    
    if(!streamVideoClient) return (<div>
   Loading...
    </div> )

  return (
    <StreamVideo client={streamVideoClient!}>
      {children}
    </StreamVideo>
  )
}

export default StreamClientProvider
