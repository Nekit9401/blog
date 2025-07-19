import { transformPost } from '../transformers';

export const updatePost = async ({ id: postId, imageUrl, title, content }) => {
	const response = await fetch(`http://localhost:3000/posts/${postId}`, {
		method: 'PATCH',
		headers: {
			'Content-type': 'application/json; charset=UTF-8',
		},
		body: JSON.stringify({
			image_url: imageUrl,
			title,
			content,
		}),
	});

	const post = await response.json();
	return post && transformPost(post);
};
