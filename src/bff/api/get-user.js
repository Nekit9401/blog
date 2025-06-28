import { transformUser } from '../transformers';

export const getUser = async (loginToFind) => {
	const response = await fetch(`http://localhost:3000/users?login=${loginToFind}`);
	const [loadedUser] = await response.json();
	return loadedUser && transformUser(loadedUser);
};
