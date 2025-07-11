import { addSessions, deleteSession, getSession } from './api';

export const sessions = {
	create(user) {
		const hash = Math.random().toFixed(50);

		addSessions(hash, user);

		return hash;
	},
	async remove(hash) {
		const session = await getSession(hash);

		if (!session) {
			return;
		}
		deleteSession(session.id);
	},
	async access(hash, accessRole) {
		if (!hash) return;
		const session = await getSession(hash);

		return !!session.user && accessRole.includes(session.user.roleId);
	},
};
