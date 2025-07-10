export const addSessions = async (hash, user) => {
	const response = await fetch('http://localhost:3000/sessions', {
		method: 'POST',
		headers: {
			'Content-type': 'application/json; charset=UTF-8',
		},
		body: JSON.stringify({
			hash,
			user,
		}),
	});

	const addestSession = await response.json();
};
