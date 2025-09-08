import { useStreamVideoClient } from '@stream-io/video-react-sdk'
import React, { useEffect } from 'react'

const useGetCallById = (id: string) => {
    const [call , setCall ] = React.useState<any>(null) ;
    const [isCallLoading , setIsCallLoading] = React.useState<boolean>(true) ;

    const client = useStreamVideoClient() ;
    useEffect(() => {
        if(!client || !id) return ;

        const getCall = async () =>{
            try {
                const {calls} = await client.queryCalls({
                    filter_conditions : {
                        id
                    }
                })
                if(calls.length > 0){
                    setCall(calls[0]) ;
                }
            } catch (error) {
                
            }finally{
                setIsCallLoading(false) ;
            }
        }

        getCall() ;
    }, [client, id]) ;
    return {call , isCallLoading} ;
}

export default useGetCallById
