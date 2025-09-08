'use client'
import { QUICK_ACTIONS } from "@/constants";
import ActionCard from "@/components/ActionCard";
import useUserRole from "@/hooks/useUserRole";
import { useState } from "react";
import { api } from "@/../convex/_generated/api";
import { useQuery } from "convex/react";
import { useRouter } from "next/navigation";
import ModalCard from "@/components/ModalCard";
import MeetingCard from "@/components/MeetingCard";
export default function Home() {
  const router = useRouter();
  const interviews = useQuery(api.interviews.getMyInterviews);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("Start");
  const { role, isLoading } = useUserRole();
  if (isLoading || interviews === undefined) {
    return <div>Loading...</div>
  }
  const handleQuickAction = (title: string) => {
    // Handle the quick action here
    switch (title) {
      case "New Call": setShowModal(true); setModalType("Start"); break;
      case "Join Interview": setShowModal(true); setModalType("Join"); break;
      default: router.push(title.toLowerCase()); break;
    }
  }


  return (
    <div>
      {
        role === 'interviewer' ?
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {QUICK_ACTIONS.map((action) => (
              <ActionCard
                key={action.title}
                action={action}
                onClick={() => handleQuickAction(action.title)}
              />
            ))}
          </div> :
          <div className="flex flex-col items-center justify-center h-[80vh]">
            <h2 className="text-3xl font-bold mb-4">Welcome to CodeShare!</h2>
            {
              interviews && interviews.length > 0 ? (
                <div className="w-full max-w-2xl">
                  <h3 className="text-xl font-semibold mb-4">Your Upcoming Interviews</h3>
                  <div className="space-y-4">
                    {interviews.map((interview) => (
                      <MeetingCard interview={interview} key={interview._id} />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-gray-500">No upcoming interviews</div>
              )
            }
          </div>
      }
      <ModalCard isOpen={showModal} modalType={modalType} onClose={() => setShowModal(false)} />
    </div>
  );
}
