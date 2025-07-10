export const transformComments = (dbComments) => ({
	...dbComments,
	authorId: dbComments.author_id,
	postId: dbComments.post_id,
	publishedAt: dbComments.published_at,
});
