import { OPERATION_SERVER } from '../../constants';
import { setPostData } from '../actions';

export const savePostAsync = (requestServer, newPostData) => async (dispatch) => {
	const updatedePostData = await requestServer(OPERATION_SERVER.SAVE_POST, newPostData);

	dispatch(setPostData(updatedePostData.res));
};
