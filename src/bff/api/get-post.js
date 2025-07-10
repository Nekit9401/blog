import { transformPost } from '../transformers';

export const getPost = async (postId) => {
	const response = await fetch(`http://localhost:3000/posts/${postId}`);
	const loadedPost = await response.json();
	return loadedPost && transformPost(loadedPost);
};
