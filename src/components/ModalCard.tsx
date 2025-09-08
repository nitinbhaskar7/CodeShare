'use client'
import React, { useState } from 'react'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useMeetingActions } from '@/hooks/useMeetingActions';
interface ModalCardProps {
    isOpen: boolean;
    modalType: string;
    onClose: () => void;
}

const ModalCard = ({ isOpen, modalType, onClose }: ModalCardProps) => {
    if (!isOpen) return null;
    const isStart = modalType === "Start";
    const [meetingId, setMeetingId] = useState<string | null>(null);
    const {createInstantMeeting , joinMeeting} = useMeetingActions() 
    return (
        <>
            {isStart ?
                <AlertDialog open={isOpen}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Start a New Meeting ?</AlertDialogTitle>

                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={async ()=>{
                               await createInstantMeeting() ;
                                onClose() ;
                            }}>Continue</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
                :
                <Dialog open={isOpen} >

                    <DialogContent className="sm:max-w-md" showCloseButton={false}>
                        <DialogHeader>
                            <DialogTitle>
                                   Meeting ID
                            </DialogTitle>
                        </DialogHeader>
                        <div className="flex items-center gap-2">
                            <div className="grid flex-1 gap-2">
                                <Input
                                    id="link"
                                    value={meetingId ? meetingId : ''}
                                    placeholder='Enter Meeting ID'
                                    onChange={(e) => setMeetingId(e.target.value)}
                                />
                            </div>
                        </div>
                        <DialogFooter className="sm:justify-start">
                                <Button disabled={!meetingId} onClick={() => {
                                    if(meetingId)
                                    joinMeeting(meetingId) ;
                                setMeetingId(null) ; onClose() ;
                                }}>Join</Button>
                            <DialogClose asChild>
                                <Button onClick={onClose} type="button" variant="secondary">
                                    Close
                                </Button>
                            </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>}
        </>
    )
}


export default ModalCard
