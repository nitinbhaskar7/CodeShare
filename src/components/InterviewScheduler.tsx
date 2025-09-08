'use client'
import { useUser } from '@clerk/nextjs';
import { useStreamVideoClient } from '@stream-io/video-react-sdk'
import { useMutation, useQuery } from 'convex/react';
import React, { use, useState } from 'react'
import { api } from '../../convex/_generated/api';
import { Button } from './ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import UserInfo from './UserInfo';
import { Loader2Icon, XIcon } from 'lucide-react';
import { Calendar } from './ui/calendar';
import { TIME_SLOTS } from '@/constants';
import MeetingCard from './MeetingCard';

const InterviewScheduler = () => {
    const client = useStreamVideoClient();
    const { user } = useUser();
    const [isOpen, setisOpen] = useState(false)
    const [isCreating, setisCreating] = useState(false)


    const interviews = useQuery(api.interviews.getAllInterviews);
    const users = useQuery(api.users.getUsers);
    const createInterview = useMutation(api.interviews.createInterview);
    const candidates = users?.filter((u) => u.role === 'candidate');
    const interviewers = users?.filter((u) => u.role === 'interviewer');
    const [formData, setformData] = useState({
        title: '',
        description: '',
        date: new Date(),
        time: '09:00',
        candidateId: '',
        interviewerIds: user?.id ? [user.id] : []
    })

    const scheduleMeeting = async () => {
        if (!client || !user) return;
        if (!formData.candidateId || formData.interviewerIds.length === 0) {
            alert("Please select candidate and interviewer");
            return;
        }
        setisCreating(true);
        try {
            const [hours, minutes] = formData.time.split(':')
            const meetingDate = new Date(formData.date);
            meetingDate.setHours(parseInt(hours), parseInt(minutes), 0);

            const id = crypto.randomUUID();
            // create a call in stream

            const call = client.call('default', id);
            await call.getOrCreate({
                data: {
                    starts_at: meetingDate.toISOString(),
                    custom: {
                        description: formData.title,
                        additionalDetails: formData.description
                    }
                }
            })

            await createInterview({
                title: formData.title,
                description: formData.description,
                startTime: meetingDate.getTime(),
                status: "upcoming",
                streamCallId: id,
                candidateId: formData.candidateId,
                interviewerIds: formData.interviewerIds
            })
            setisOpen(false);
            setformData({
                title: '',
                description: '',
                date: new Date(),
                time: '09:00',
                candidateId: '',
                interviewerIds: user?.id ? [user.id] : []
            })
        } catch (error) {
            console.log("Error scheduling meeting: ", error);
        } finally {
            setisCreating(false);
        }

    }

    const addInterviewer = (id: string) => {
        if (formData.interviewerIds.includes(id)) return;
        setformData((prev) => ({
            ...prev,
            interviewerIds: [...prev.interviewerIds, id]
        }))
    }

    const removeInterviewer = (id: string) => {
        if (id === user?.id) return; // cannot remove self
        setformData((prev) => ({
            ...prev,
            interviewerIds: prev.interviewerIds.filter((i) => i !== id)
        }))
    }
    
    
    const selectedInterviewers = interviewers?.filter((i) => formData.interviewerIds.includes(i.clerkId));
    const availableInterviewers = interviewers?.filter(
        (i) => !formData.interviewerIds.includes(i.clerkId)
    );
    
    return (
        <div >
            <Dialog open={isOpen} onOpenChange={setisOpen}>
                <DialogTrigger>Schedule Interview</DialogTrigger>
                <DialogContent className="max-w-fit">
                    <DialogHeader>
                        <DialogTitle>Schedule Interview </DialogTitle>
                    </DialogHeader>
                        <Input className='' type='text' placeholder='Title' value={formData.title} onChange={(e) => setformData((prev) => ({ ...prev, title: e.target.value }))} />
                        <Textarea  placeholder='Description' value={formData.description} onChange={(e) => setformData((prev) => ({ ...prev, description: e.target.value }))} />
                        <Select onValueChange={(value)=>{
                            setformData((prev) => ({ ...prev, candidateId: value }));
                        }}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select Candidate"  />
                            </SelectTrigger>
                            <SelectContent>
                                {candidates?.map((candidate) => (
                                    <SelectItem key={candidate.clerkId} value={candidate.clerkId} >
                                        <UserInfo user={candidate} />
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                             <div className="space-y-2">
                <label className="text-sm font-medium">Interviewers</label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {selectedInterviewers && selectedInterviewers.map((interviewer) => (
                    <div
                      key={interviewer.clerkId}
                      className="inline-flex items-center gap-2 bg-secondary px-2 py-1 rounded-md text-sm"
                    >
                      <UserInfo user={interviewer} />
                      {interviewer.clerkId !== user?.id && (
                        <button
                          onClick={() => removeInterviewer(interviewer.clerkId)}
                          className="hover:text-destructive transition-colors"
                        >
                          <XIcon className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                   {availableInterviewers && availableInterviewers.length > 0 && (
                  <Select onValueChange={addInterviewer}>
                    <SelectTrigger>
                      <SelectValue placeholder="Add interviewer" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableInterviewers.map((interviewer) => (
                        <SelectItem key={interviewer.clerkId} value={interviewer.clerkId}>
                          <UserInfo user={interviewer} />
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
                        <div className="flex gap-4">
                {/* CALENDAR */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Date</label>
                  <Calendar
                    mode="single"
                    selected={formData.date}
                    onSelect={(date) => date && setformData({ ...formData, date })}
                    disabled={(date) => date < new Date()}
                    className="rounded-md border"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Time</label>
                  <Select
                    value={formData.time}
                    onValueChange={(time) => setformData({ ...formData, time })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {TIME_SLOTS.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                  </div>
                <DialogFooter>
                <Button variant="outline" onClick={() => setisOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={scheduleMeeting} disabled={isCreating}>
                  {isCreating ? (
                    <>
                      <Loader2Icon className="mr-2 size-4 animate-spin" />
                      Scheduling...
                    </>
                  ) : (
                    "Schedule Interview"
                  )}
                </Button>
                  </DialogFooter>
                </DialogContent>
            </Dialog>
            {/* Show all meetings */}

            <div className='p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
                {interviews ? interviews.map((interview) => (
                  <MeetingCard key={interview._id} interview={interview} />
                  // MeetingCard
                )) : <div>Loading...</div>}
            </div>
        </div>
    )
}

export default InterviewScheduler
