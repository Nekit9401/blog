import { transformComments } from '../transformers';

export const getComments = async (postid) => {
	const response = await fetch(`http://localhost:3000/comments?post_id=${postid}`);
	const loadedComments = await response.json();

	return loadedComments && loadedComments.length > 0 && loadedComments.map(transformComments);

	// return loadedComments && transformComments(loadedComments);
};
