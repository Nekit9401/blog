import { OPERATION_SERVER } from '../../constants';
import { setPostData } from '../actions';

export const loadPostAsync = (requestServer, postId) => async (dispatch) => {
	const postData = await requestServer(OPERATION_SERVER.FETCH_POST, postId);
	dispatch(setPostData(postData.res));
};
