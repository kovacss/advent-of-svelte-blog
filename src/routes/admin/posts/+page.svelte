<script lang="ts">
    import { resolve } from '$app/paths';
	import { getAllPosts } from './posts.remote';

	const data = await getAllPosts();
</script>

<a class="button" href={resolve('/admin/posts/new')}>New Post</a>

<ol>
	{#each data as post}
		<li>
            <a href={resolve(`/admin/posts/${post.id}`)}>
                {post.title}
            </a>
            </li>
	{/each}
</ol>
