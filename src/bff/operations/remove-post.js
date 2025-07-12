import { deleteComment, deletePost, getComments } from '../api';
import { ROLE } from '../constants';
import { sessions } from '../sessions';

export const removePost = async (hash, postId) => {
	const accessRoles = [ROLE.ADMIN];

	const access = await sessions.access(hash, accessRoles);

	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const comments = await getComments(postId);

	const deleteCommentsPromises = comments.map((comment) => deleteComment(comment.id));

	await Promise.all([...deleteCommentsPromises, deletePost(postId)]);

	return {
		error: null,
		res: true,
	};
};
