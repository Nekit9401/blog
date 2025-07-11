// import { transformSession } from '../transformers';

export const getSession = async (hash) => {
	const response = await fetch(`http://localhost:3000/sessions?hash=${hash}`);
	const [loadedSession] = await response.json();

	return loadedSession && loadedSession;
	// return loadedSession && transformSession(loadedSession);
};
