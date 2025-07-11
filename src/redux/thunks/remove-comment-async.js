import { OPERATION_SERVER } from '../../constants';
import { setPostData } from '../actions';

export const removeCommentAsync = (requestServer, postId, idComment) => async (dispatch) => {
	const postData = await requestServer(OPERATION_SERVER.REMOVE_POST_COMMENT, postId, idComment);

	dispatch(setPostData(postData.res));
};
