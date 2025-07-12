import styled from 'styled-components';
import { Icon } from '../../../../components';

const SpecialPanelContainer = ({ className, publishedAt, iconEditButton, onEditButton }) => {
	return (
		<div className={className}>
			<div className='published-at'>
				<Icon iconId='fa-calendar-o' size={20} margin={'0 10px 0 0'} cursor={'default'} />
				{publishedAt}
			</div>
			<div className='buttons'>
				<Icon iconId={iconEditButton} size={20} margin={'0 10px 0 0'} onClick={onEditButton} />
				<Icon iconId='fa-trash-o' size={20} margin={'0 10px 0 0'} onClick={() => {}} />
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
