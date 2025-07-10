import { OPERATION_SERVER } from '../../constants';
import { setPostData } from '../actions';

export const addCommentAsync = (requestServer, postId, userId, authorName, content) => async (dispatch) => {
	const postData = await requestServer(OPERATION_SERVER.ADD_POST_COMMENT, postId, userId, authorName, content);

	dispatch(setPostData(postData.res));
};
