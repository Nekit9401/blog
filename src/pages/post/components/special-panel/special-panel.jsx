import styled from 'styled-components';
import { Icon } from '../../../../components';
import { useDispatch } from 'react-redux';
import { ACTION_TYPE, deletePostAction, openModal } from '../../../../redux/actions';
import { removePostAsync } from '../../../../redux/thunks';
import { useServerRequest } from '../../../../hooks';
import { useNavigate } from 'react-router-dom';

const SpecialPanelContainer = ({ className, postId, publishedAt, iconEditButton, onEditButton }) => {
	const dispatch = useDispatch();
	const requestServer = useServerRequest();
	const navigate = useNavigate();

	const onDeletePost = () => {
		dispatch(
			openModal({
				text: 'Удалить статью?',
				onConfirm: async () => {
					await dispatch(removePostAsync(requestServer, postId));
					dispatch(deletePostAction());
					navigate('/');
				},
			}),
		);
	};

	return (
		<div className={className}>
			<div className='published-at'>
				<Icon iconId='fa-calendar-o' size={20} margin={'0 10px 0 0'} />
				{publishedAt}
			</div>
			<div className='buttons'>
				<Icon iconId={iconEditButton} size={20} margin={'0 10px 0 0'} onClick={onEditButton} />
				<Icon iconId='fa-trash-o' size={20} margin={'0 10px 0 0'} onClick={onDeletePost} />
			</div>
		</div>
	);
};

export const SpecialPanel = styled(SpecialPanelContainer)`
	display: flex;
	justify-content: space-between;
	margin: ${({ margin }) => margin};
	font-size: 18px;

	& .published-at {
		display: flex;
		align-items: center;
	}

	& .buttons {
		display: flex;
		align-items: center;
	}
`;
