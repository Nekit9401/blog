import { generateDate } from '../utils';

export const addUser = async (login, password) => {
	const response = await fetch('http://localhost:3000/users', {
		method: 'POST',
		headers: {
			'Content-type': 'application/json; charset=UTF-8',
		},
		body: JSON.stringify({
			login,
			password,
			registered_at: generateDate(),
			role_id: 2,
		}),
	});

	return await response.json();
};
