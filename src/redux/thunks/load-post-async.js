import { OPERATION_SERVER } from '../../constants';
import { setError, setPostData, uiStartLoading, uiStopLoading } from '../actions';

export const loadPostAsync = (requestServer, postId) => async (dispatch) => {
	dispatch(uiStartLoading());

	const postData = await requestServer(OPERATION_SERVER.FETCH_POST, postId);

	if (postData.res) {
		dispatch(setPostData(postData.res));
	}

	if (postData.error) {
		dispatch(setError(postData.error));
	}

	dispatch(uiStopLoading());
};
