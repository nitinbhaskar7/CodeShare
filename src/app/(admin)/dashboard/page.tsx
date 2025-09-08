'use client'
import { useMutation, useQuery } from 'convex/react'
import React, { useEffect, useState } from 'react'
import { api } from '../../../../convex/_generated/api'
import { Id, Doc } from '../../../../convex/_generated/dataModel';
import { getCandidateInfo, groupInterviews } from '@/lib/utils';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { INTERVIEW_CATEGORY } from '@/constants';
import { Badge } from '@/components/ui/badge';
import { CalendarIcon, CheckCircle2Icon, ClockIcon, XCircleIcon } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { format } from 'date-fns';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import CommentDialog from '@/components/CommentDialog';

const page = () => {
  type Interview = Doc<"interviews">;
  const users = useQuery(api.users.getUsers);
  const interviews = useQuery(api.interviews.getAllInterviews);
  const updateStatus = useMutation(api.interviews.updateInterviewStatus);

  const handleStatusUpdate = async (interviewId: Id<"interviews">, status: string) => {
    try {
      await updateStatus({ interviewId, status });
    } catch (error) {
      console.error("Error updating interview status:", error);
    }
  };
  if (!users || !interviews ) return <div>Loading...</div>;

   const groupedInterviews = groupInterviews(interviews);
  
  console.log(groupedInterviews)


  return (
    <div>
      <Link href="/schedule">
        <Button>Schedule New Interview</Button>
      </Link>

      <div>
        {INTERVIEW_CATEGORY.map((category) => {
          return groupedInterviews[category.id]?.length > 0 && (
            <section key={category.id}>

              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-xl font-semibold">{category.title}</h2>
                <Badge variant={category.variant}>{groupedInterviews[category.id].length}</Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {groupedInterviews[category.id].map((interview: Interview) => {
                  const candidateInfo = getCandidateInfo(users, interview.candidateId);
                  const startTime = new Date(interview.startTime);

                  return (
                    <Card key={interview._id} className="hover:shadow-md transition-all">
                      {/* CANDIDATE INFO */}
                      <CardHeader className="p-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={candidateInfo.image} />
                            <AvatarFallback>{candidateInfo.initials}</AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-base">{candidateInfo.name}</CardTitle>
                            <p className="text-sm text-muted-foreground">{interview.title}</p>
                          </div>
                        </div>
                      </CardHeader>

                      {/* DATE &  TIME */}
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <CalendarIcon className="h-4 w-4" />
                            {format(startTime, "MMM dd")}
                          </div>
                          <div className="flex items-center gap-1">
                            <ClockIcon className="h-4 w-4" />
                            {format(startTime, "hh:mm a")}
                          </div>
                          <CommentDialog interviewId={interview._id} />
                        </div>
                      </CardContent>

                      {/* PASS & FAIL BUTTONS */}
                      <CardFooter className="p-4 pt-0 flex flex-col gap-3">
                        {interview.status === "completed" && (
                          <div className="flex gap-2 w-full">
                            <Button
                              className="flex-1"
                              onClick={() => handleStatusUpdate(interview._id, "succeeded")}
                            >
                              <CheckCircle2Icon className="h-4 w-4 mr-2" />
                              Pass
                            </Button>
                            <Button
                              variant="destructive"
                              className="flex-1"
                              onClick={() => handleStatusUpdate(interview._id, "failed")}
                            >
                              <XCircleIcon className="h-4 w-4 mr-2" />
                              Fail
                            </Button>
                          </div>
                        )}
                      </CardFooter>
                    </Card>
                  )
                }
                )
                }
              </div>
            </section>
          )
        }
        )
        }
      </div>
    </div>
  )
}







export default page
