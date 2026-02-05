import { command, getRequestEvent, query } from "$app/server";
import { auth } from "$lib/auth";

export const getUser = query(async () => {
    const event = getRequestEvent();
    const session = await auth.api.getSession({
        headers: event.request.headers
    })
    return {
        id: session?.user.id,
        email: session?.user.email
    }
})

export const logout = command(async () => {
    const event = getRequestEvent();
    await auth.api.signOut({
        headers: event.request.headers
    })
})