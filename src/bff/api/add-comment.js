import { generateDate } from '../utils';

export const addComment = async (postId, userId, authorName, content) => {
	await fetch('http://localhost:3000/comments', {
		method: 'POST',
		headers: {
			'Content-type': 'application/json; charset=UTF-8',
		},
		body: JSON.stringify({
			author: authorName,
			author_id: userId,
			post_id: postId,
			content,
			published_at: generateDate(),
		}),
	});
};
