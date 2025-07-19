import { transformPost } from '../transformers';
import { generateDate } from '../utils';

export const addPost = async ({ imageUrl, title, content }) => {
	const response = await fetch(`http://localhost:3000/posts`, {
		method: 'POST',
		headers: {
			'Content-type': 'application/json; charset=UTF-8',
		},
		body: JSON.stringify({
			image_url: imageUrl,
			title,
			content,
			published_at: generateDate(),
		}),
	});
	const post = await response.json();
	return post && transformPost(post);
};
