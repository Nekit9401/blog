import styled from 'styled-components';
import { Icon } from '../../../../../../components';

const CommentContainer = ({ className, id, author, content, publishedAt }) => {
	return (
		<div className={className}>
			<div className='comment-container'>
				<div className='inform-panel'>
					<div className='author'>
						<Icon iconId='fa-user-circle-o' size={18} margin={'0 10px 0 0'} cursor={'default'} />
						{author}
					</div>
					<div className='published-at'>
						<Icon iconId='fa-calendar-o' size={18} margin={'0 10px 0 0'} cursor={'default'} />
						{publishedAt}
					</div>
				</div>
				<div className='comment-text'>{content}</div>
			</div>
			<Icon iconId='fa-trash-o' size={20} margin={'0 0 0 10px'} />
		</div>
	);
};

export const Comment = styled(CommentContainer)`
	display: flex;
	margin-top: 20px;

	& .comment-container {
		width: 550px;
		font-size: 18px;
		border: 1px solid;
		padding: 5px 10px;
	}

	& .inform-panel {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 10px;
	}

	& .author {
		display: flex;
		align-items: center;
		font-size: 20px;
		font-weight: 600;
	}

	& .published-at {
		display: flex;
		align-items: center;
	}
`;
