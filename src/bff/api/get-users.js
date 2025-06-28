import { transformUser } from '../transformers';

export const getUsers = async () => {
	const response = await fetch('http://localhost:3000/users');
	const loadedUsers = await response.json();
	return loadedUsers && loadedUsers.map(transformUser);
};
