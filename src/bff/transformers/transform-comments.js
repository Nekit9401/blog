export const transformComments = (dbComments) => ({
	id: dbComments.id,
	author: dbComments.author,
	content: dbComments.content,
	authorId: dbComments.author_id,
	postId: dbComments.post_id,
	publishedAt: dbComments.published_at,
});
