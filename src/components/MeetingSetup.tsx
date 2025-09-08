'use client'
import { DeviceSettings, useCall, VideoPreview } from '@stream-io/video-react-sdk';
import React, { useEffect } from 'react'
import { Switch } from './ui/switch';
import { Button } from './ui/button';
const MeetingSetup = ({ onComplete } : { onComplete: () => void }) => {

    const [isVideoEnabled, setIsVideoEnabled] = React.useState(true) ;
    const [isAudioEnabled, setIsAudioEnabled] = React.useState(true) ;
    const call = useCall() ; // inside of StreamCall once we passed the call object we can use this hook to get the call object
    if(!call) return <div>Loading...</div>
    useEffect(()=>{
        if(!isVideoEnabled){
            call.camera.disable() ;
        }
        else{
            call.camera.enable() ;
        }
    }, [isVideoEnabled, call.camera])

    useEffect(()=>{
        if(!isAudioEnabled){
            call.microphone.disable() ;
        }
        else{
            call.microphone.enable() ;
        }
    }, [isAudioEnabled, call.microphone])

    const handleJoin = async () =>{
        await call.join() ;
        onComplete() ;
    }

    return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <div className="flex flex-row w-full max-w-3xl rounded-2xl shadow-xl border p-8 gap-8">
                {/* Left: Video Preview */}
                <div className="flex-1 flex items-center justify-center">
                        <VideoPreview  />
                </div>
                {/* Right: Options */}
                <div className="flex-1 flex flex-col gap-6 justify-center">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold mb-1">Lobby</h2>
                        <p className="text-sm">Set up your devices before joining the call</p>
                    </div>
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <span className="font-medium">Video</span>
                            <Switch checked={isVideoEnabled} onClick={() => setIsVideoEnabled(!isVideoEnabled)} />
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="font-medium">Audio</span>
                            <Switch checked={isAudioEnabled} onClick={() => setIsAudioEnabled(!isAudioEnabled)} />
                        </div>
                    </div>
                    <div className="m-auto w-fit ">
                        <DeviceSettings />
                    </div>
                    <Button onClick={handleJoin} className="w-full text-base font-semibold py-2">
                        Join Call
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default MeetingSetup
