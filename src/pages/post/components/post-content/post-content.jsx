import styled from 'styled-components';
import { H2, Icon } from '../../../../components';

const PostContentContainer = ({ className, post }) => {
	const { id, title, imageUrl, content, publishedAt } = post;

	return (
		<div className={className}>
			{imageUrl && <img src={imageUrl} alt={title} />}
			<H2>{title}</H2>
			<div className='special-panel'>
				<div className='published-at'>
					<Icon iconId='fa-calendar-o' size={20} margin={'0 10px 0 0'} cursor={'default'} />
					{publishedAt}
				</div>
				<div className='buttons'>
					<Icon iconId='fa-pencil-square-o' size={20} margin={'0 10px 0 0'} />
					<Icon iconId='fa-trash-o' size={20} margin={'0 10px 0 0'} />
				</div>
			</div>
			<div className='post-text'>{content}</div>
		</div>
	);
};

export const PostContent = styled(PostContentContainer)`
	& img {
		float: left;
		margin: 0 20px 16px 0;
	}

	& .special-panel {
		display: flex;
		justify-content: space-between;
		margin: -20px 0 20px;
		font-size: 18px;
	}

	& .published-at {
		display: flex;
		align-items: center;
	}

	& .buttons {
		display: flex;
		align-items: center;
	}

	& .post-text {
		font-size: 18px;
	}
`;
