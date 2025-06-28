export const getRoles = async () => {
	const response = await fetch('http://localhost:3000/roles');

	return await response.json();
};
