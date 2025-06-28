import { setUserRole } from '../api';

export const updateUserRole = async (userid, roleId) => {
	await setUserRole(userid, roleId);
};
