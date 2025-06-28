export const deleteUser = async (userId) => {
	await fetch(`http://localhost:3000/users/${userId}`, {
		method: 'DELETE',
	});
};
