import { useSelector } from 'react-redux';
import { selectUserSession } from '../redux/selectors';
import { server } from '../bff';
import { OPERATION_SERVER } from '../constants';
import { useCallback } from 'react';

export const useServerRequest = () => {
	const session = useSelector(selectUserSession);

	return useCallback(
		(operation, ...params) => {
			const request = [
				OPERATION_SERVER.REGISTER,
				OPERATION_SERVER.AUTHORIZE,
				OPERATION_SERVER.UPDATE_USER_ROLE,
				OPERATION_SERVER.REMOVE_USER,
				OPERATION_SERVER.FETCH_POST,
				OPERATION_SERVER.FETCH_POSTS,
			].includes(operation)
				? params
				: [session, ...params];

			return server[operation](...request);
		},
		[session],
	);
};
