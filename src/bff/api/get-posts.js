import { transformPost } from '../transformers';

export const getPosts = async () => {
	const response = await fetch('http://localhost:3000/posts');
	const loadedPosts = await response.json();
	return loadedPosts && loadedPosts.map(transformPost);
};
