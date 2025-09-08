import { useUser } from '@clerk/nextjs';
import { useStreamVideoClient , Call } from '@stream-io/video-react-sdk';
import React, { useEffect } from 'react'

const useGetCalls = () => {
    const [calls, setCalls] = React.useState<any[]>([]);
    const [isLoading, setIsLoading] = React.useState(false);


    const { user, isLoaded } = useUser();
    const client = useStreamVideoClient();



    useEffect(() => {
        const loadCalls = async () => {
            setIsLoading(true);

            try {
                if (!user || !isLoaded || !client) {
                    return;
                }
                const { calls } = await client.queryCalls({
                    sort: [{ field: "starts_at", direction: -1 }],
                    filter_conditions: {
                        starts_at: { $exists: true },
                        $or: [{ created_by_user_id: user.id }, { members: { $in: [user.id] } }], // either created by or a member of the call has the access to the recordings
                    },
                });
                setCalls(calls);
            } catch (error) {
                console.log('Error fetching calls: ', error);
            } finally {
                setIsLoading(false);
            }
        }
        loadCalls();
    }, [user, client])


    const now = new Date();

    const endedCalls = calls?.filter(({ state: { startsAt, endedAt } }: Call) => {
        return (startsAt && new Date(startsAt) < now) || !!endedAt;
    });

    const upcomingCalls = calls?.filter(({ state: { startsAt } }: Call) => {
        return startsAt && new Date(startsAt) > now;
    });

    const liveCalls = calls?.filter(({ state: { startsAt, endedAt } }: Call) => {
        return startsAt && new Date(startsAt) < now && !endedAt;
    });

    return { calls, endedCalls, upcomingCalls, liveCalls, isLoading };
}



export default useGetCalls
