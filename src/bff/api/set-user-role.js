export const setUserRole = async (userId, roleId) => {
	await fetch(`http://localhost:3000/users/${userId}`, {
		method: 'PATCH',
		headers: {
			'Content-type': 'application/json; charset=UTF-8',
		},
		body: JSON.stringify({
			role_id: roleId,
		}),
	});
};
