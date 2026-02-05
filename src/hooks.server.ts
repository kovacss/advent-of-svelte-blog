import * as Sentry from "@sentry/sveltekit";
import { building } from "$app/environment";
import { auth } from "$lib/auth";
import type { Handle } from "@sveltejs/kit";
import { sequence } from "@sveltejs/kit/hooks";
import { svelteKitHandler } from "better-auth/svelte-kit";

const authHandle: Handle = async ({ event, resolve }) => {
   return svelteKitHandler({event, resolve, auth, building})
}

const sessionHandle: Handle = async({ event, resolve }) => {
    const session = await auth.api.getSession({
        headers: event.request.headers
    })
    console.log('Session:', session);
    event.locals.user = session?.user;
    const response = await resolve(event)
    return response
}

const logHandle: Handle = async ({ event, resolve }) => {
    console.log(`Request start  for ${event.url.pathname}`);
    // You can add custom logic here, such as logging or modifying the request
    const response = await resolve(event);
    console.log(`Request end  for ${event.url.pathname} ${response.status}`);
    // You can also modify the response before returning it
    return response;
}

export const handle = sequence(Sentry.sentryHandle(), sequence(logHandle, sessionHandle, authHandle));
export const handleError = Sentry.handleErrorWithSentry();