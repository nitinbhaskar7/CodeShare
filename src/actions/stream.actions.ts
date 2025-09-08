"use server"
import { currentUser } from "@clerk/nextjs/server"
import {StreamClient} from "@stream-io/node-sdk"

export const streamTokenProvider = async () => {
        const user = await currentUser();
        if (!user) throw new Error("User not found");

        const client = new StreamClient(
            process.env.STREAM_API_KEY || "",
            process.env.STREAM_API_SECRET || ""
        );

        const token =  client.generateUserToken({
            user_id : user.id,
            iat : Math.floor(Date.now() / 1000) - 10 , // issued at 10 seconds ago to avoid clock drift issues
        });
        return token ;
    } 