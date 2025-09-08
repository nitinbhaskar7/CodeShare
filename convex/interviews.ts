import {mutation, query}  from "./_generated/server" ;
import {v} from "convex/values" ;

export const getAllInterviews = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    // Fetch all interviews (Convex can only filter scalars)
    const allInterviews = await ctx.db.query("interviews").collect();

    // Filter in JS for array membership
    return allInterviews.filter((interview) =>
      interview.interviewerIds?.includes(identity.subject)
    );
  },
});

export const getMyInterviews = query({
    handler : async (ctx) => {
        const identity = await ctx.auth.getUserIdentity() ;
        if(!identity) throw new Error("Not authenticated") ;

        return await ctx.db.query("interviews").withIndex("by_candidate_id" , (q)=>{
            return q.eq("candidateId" , identity.subject) ;
        }).collect();

    }
})

export const getInterviewByStreamCallId = query({
    args : {
        streamCallId : v.string()
    },
    handler : async (ctx , args) => {
        const identity = await ctx.auth.getUserIdentity() ;
        if(!identity) throw new Error("Not authenticated") ;

        return await ctx.db.query("interviews").withIndex("by_stream_call_id" , (q)=>{
            return q.eq("streamCallId" , args.streamCallId) ;
        }).first();

    }
})

export const createInterview = mutation({
    args : {
       title : v.string(),
    description : v.optional(v.string()),
    startTime : v.number(),
    status : v.string(),
    streamCallId : v.string(),
    candidateId : v.string() , // clerkId of candidate
    interviewerIds : v.array(v.string())
    },
    handler : async (ctx , args) => {
        const identity = await ctx.auth.getUserIdentity() ;
        if(!identity) throw new Error("Not authenticated") ;

        return await ctx.db.insert("interviews" , {
            ...args,
        })
    }
})

export const updateInterviewStatus = mutation({
    args : {
        interviewId : v.id("interviews"),
        status : v.string()
    },
    handler : async (ctx , args) => {
        const identity = await ctx.auth.getUserIdentity() ;
        if(!identity) throw new Error("Not authenticated") ;

        return await ctx.db.patch(args.interviewId , {
            status : args.status,
            ...(args.status === "completed" ? {endTime : Date.now()} : {})
        })
    }
})
