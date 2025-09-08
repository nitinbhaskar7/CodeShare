Convex -> Real-Time DB 

schema.ts 

run npx convex dev also while running the project 

We store clerkId in db

GetStream for Video streaming  

npm i @stream-io/video-react-sdk
npm i @stream-io/node-sdl


Webhooks are between the clerk and convex and we do it in the convex folder and also search in convex docs 

https://docs.convex.dev/functions/http-actions

Check this page to find the endpoint for Convex to give as the endpoint of Webhook in Clerk 

Go to convex and set environment variable of singing secret of the webhook from clerk webhook of user created as CLERK_WEBHOOK_SECRET=wwfsk32rh2k3rb2

http.ts in convex handles the http requests so use it 

npm i @monaco-editor/react -> Edtitor

Resizable component from ShadCN 

Stream and Clerk are connected 

import { Doc } from "../../convex/_generated/dataModel";

type User = Doc<"users">; // Gives type of user from convex db