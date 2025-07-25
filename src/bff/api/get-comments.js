import { transformComments } from '../transformers';

const ALL_COMMENTS_URL = 'http://localhost:3000/comments';
const POST_COMMENTS_URL = 'http://localhost:3000/comments?post_id=';

export const getComments = async (postid) => {
	const url = postid === undefined ? ALL_COMMENTS_URL : POST_COMMENTS_URL + postid;

	const response = await fetch(url);
	const loadedComments = await response.json();

	return loadedComments.map(transformComments);

	// return loadedComments && transformComments(loadedComments);
};
