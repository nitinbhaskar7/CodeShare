import React, { useState } from 'react'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './ui/resizable'
import { CallControls, CallingState, CallParticipantsList, PaginatedGridLayout, SpeakerLayout, useCallStateHooks } from '@stream-io/video-react-sdk'
import { useRouter } from 'next/navigation';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Button } from './ui/button';
import { LayoutListIcon, User2Icon } from 'lucide-react';
import EndCallButton from './EndCallButton';
import CodeEditor from './CodeEditor';

const MeetingRoom = () => {
  const [viewParticipant, setViewParticipant] = useState<Boolean>(false);
  const [viewMode, setViewMode] = useState<"Grid" | "Speaker">("Grid");
  const router = useRouter() ;
  const {useCallCallingState} = useCallStateHooks() ;
  const callingState = useCallCallingState() ;

  if(callingState!== CallingState.JOINED){
    return <div>Loading...</div>
  }


  return (
    <ResizablePanelGroup direction='horizontal'>
      <ResizablePanel minSize={20} defaultSize={20}>
        <div>
        {
          viewMode === "Grid" ? <PaginatedGridLayout /> : <SpeakerLayout />
        }
        {
          viewParticipant && <CallParticipantsList onClose={() => setViewParticipant(false)} />
        }
        </div>
        <div>
          {/* Controls */}
          <CallControls onLeave={() => router.push('/')} />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button>
                  <LayoutListIcon className='mr-2' size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setViewMode("Grid")} >Grid View</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setViewMode("Speaker")} >Speaker View</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button onClick={() => setViewParticipant(true)} className='ml-2'>
              <User2Icon className='mr-2' size={16} />
            </Button>
            <EndCallButton />
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel minSize={50} defaultSize={80}>
        <CodeEditor />
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}

export default MeetingRoom
