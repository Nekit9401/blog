import { deleteUser } from '../api';

export const removeUser = async (deletedUserId) => {
	await deleteUser(deletedUserId);
};
