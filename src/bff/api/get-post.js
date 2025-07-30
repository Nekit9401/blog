import { transformPost } from '../transformers';

export const getPost = async (postId) => {
	try {
		const response = await fetch(`http://localhost:3000/posts/${postId}`);
		if (!response.ok) {
			throw new Error(`Cтатья не найдена ${response.status}`);
		}
		const loadedPost = await response.json();
		return loadedPost && transformPost(loadedPost);
	} catch (error) {
		throw error.message;
	}
};
