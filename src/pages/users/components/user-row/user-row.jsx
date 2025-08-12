import styled from 'styled-components';
import { Icon } from '../../../../components';
import { TableRow } from '../table-row/table-row';
import { useState } from 'react';
import { useServerRequest } from '../../../../hooks';
import { OPERATION_SERVER, PROP_TYPE } from '../../../../constants';
import PropTypes from 'prop-types';

const UserRowContainer = ({ className, id: userId, login, registeredAt, roleId: userRoleId, roles, onUserRemove }) => {
	const [initialroleId, setInitialRoleId] = useState(userRoleId);
	const [selectedRoleId, setSelectedRoleId] = useState(userRoleId);

	const requestServer = useServerRequest();

	const onRoleChange = ({ target }) => {
		setSelectedRoleId(Number(target.value));
	};

	const onRoleSave = async (userId, newUserRoleId) => {
		await requestServer(OPERATION_SERVER.UPDATE_USER_ROLE, userId, newUserRoleId);
		setInitialRoleId(newUserRoleId);
	};

	const isSaveButtonDisabled = selectedRoleId === initialroleId;

	return (
		<div className={className}>
			<TableRow border={true}>
				<div className='login-column'>{login}</div>
				<div className='registered-at-column'>{registeredAt}</div>
				<div className='role-column'>
					<select value={selectedRoleId} onChange={onRoleChange}>
						{roles.map(({ id: roleId, name: roleName }) => (
							<option key={roleId} value={roleId}>
								{roleName}
							</option>
						))}
					</select>
					<Icon
						disabled={isSaveButtonDisabled}
						iconId='fa-floppy-o'
						size={22}
						margin={'0 0 0 10px'}
						onClick={() => onRoleSave(userId, selectedRoleId)}
					/>
				</div>
			</TableRow>
			<Icon iconId='fa-trash-o' size={22} margin={'0 0 0 10px'} onClick={onUserRemove} />
		</div>
	);
};

export const UserRow = styled(UserRowContainer)`
	display: flex;
	align-items: center;
	margin-top: 10px;

	& select {
		font-size: 16px;
		padding: 0 5px;
	}
`;

UserRow.propTypes = {
	id: PropTypes.string.isRequired,
	login: PropTypes.string.isRequired,
	registeredAt: PropTypes.string.isRequired,
	roleId: PROP_TYPE.ROLE_ID.isRequired,
	roles: PropTypes.arrayOf(PROP_TYPE.ROLE).isRequired,
	onUserRemove: PropTypes.func.isRequired,
};
