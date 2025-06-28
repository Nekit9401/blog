export const transformUser = (dbUSer) => ({
	id: dbUSer.id,
	login: dbUSer.login,
	password: dbUSer.password,
	registeredAt: dbUSer.registered_at,
	roleId: dbUSer.role_id,
});
