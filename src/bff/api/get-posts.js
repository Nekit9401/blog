import { transformPost } from '../transformers';

export const getPosts = async (page, limit) => {
	const response = await fetch(`http://localhost:3000/posts?_page=${page}&_limit=${limit}`);
	const [loadedPosts, totalCountPosts] = await Promise.all([response.json(), response.headers.get('X-Total-Count')]);

	return {
		posts: loadedPosts && loadedPosts.map(transformPost),
		totalCountPosts,
	};
};
