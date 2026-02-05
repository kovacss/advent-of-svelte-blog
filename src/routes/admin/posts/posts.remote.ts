import { form, getRequestEvent, query } from "$app/server";
import * as v from 'valibot';
import { db } from "$lib/server/db";
import { auth } from "$lib/auth";
import { error, redirect } from "@sveltejs/kit";
import { post } from "$lib/server/db/schema";
import { eq } from "drizzle-orm";

export const getAllPosts = query(async () => {
    return db.query.post.findMany()
})

export const getPostById = query(v.string(), async (id: string) => {
    const postItem = await db.query.post.findFirst({
        where: (postItem, { eq }) => eq(postItem.id, id)
    });
    return postItem;
})

export const createPost = form(v.object({
    title: v.pipe(v.string(), v.nonEmpty("Title is required")),
    body: v.pipe(v.string(), v.nonEmpty("Body is required")),
}), async ({ title, body }) => {

    const event = getRequestEvent();
    const session = await auth.api.getSession({
        headers: event.request.headers
    })
    if (!session?.user.id) {
        error(401, 'Unauthorized');
    }

    const slug = title.toLocaleLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

    await db.insert(post).values({
        title,
        body,
        slug,
        authorId: session.user.id
    });

    redirect(303, '/admin/posts');
})

export const editPost = form(v.object({
    id: v.pipe(v.string(), v.nonEmpty("ID is required")),
    title: v.pipe(v.string(), v.nonEmpty("Title is required")),
    body: v.pipe(v.string(), v.nonEmpty("Body is required")),
}), async ({ id, title, body }) => {

    const slug = title.toLocaleLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
    await db.update(post).set({
        title,
        body,
        slug
    }).where(eq(post.id, id));

    redirect(303, '/admin/posts');
}) 
 