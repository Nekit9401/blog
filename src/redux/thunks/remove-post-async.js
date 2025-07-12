import { OPERATION_SERVER } from '../../constants';
import { ACTION_TYPE } from '../actions';

export const removePostAsync = (requestServer, postId) => async () => {
	await requestServer(OPERATION_SERVER.REMOVE_POST, postId);

	// dispatch(setPostData(postData.res));
};
