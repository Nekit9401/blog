export const deleteComment = async (idComment) => {
	await fetch(`http://localhost:3000/comments/${idComment}`, {
		method: 'DELETE',
	});
};
