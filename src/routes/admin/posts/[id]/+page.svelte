<script lang="ts">
	import { page } from "$app/state";
	import { editPost, getPostById } from "../posts.remote";


    const post = await getPostById(page.params.id!);
</script>

<h3>Edit Post</h3>
<form {...editPost}>
    <input type="hidden" name="id" value={post?.id} />
	<div class="row">
		<label>
			Title:
			<input {...editPost.fields.title.as('text')}
            value={post?.title} />
		</label>
        {#each editPost.fields.title.issues() as issue (issue.message)}
            <p class="error">{issue.message}</p>
        {/each}
	</div>
	<div class="row">
		<label>
			Body:
			<textarea {...editPost.fields.body.as('text')} 
            value={post!.body}></textarea>
		</label>
	</div>
	<button type="submit">Edit Post</button>
</form>