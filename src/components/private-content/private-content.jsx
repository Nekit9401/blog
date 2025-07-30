import { useSelector } from 'react-redux';
import { Error } from '../error/error';
import { selectUserRole } from '../../redux/selectors';
import { checkAccess } from '../../utils';

export const PrivateContent = ({ children, access, serverError = null }) => {
	const userRole = useSelector(selectUserRole);

	const accessError = checkAccess(access, userRole) ? null : 'Доступ запрещен';
	const error = serverError || accessError;

	return error ? <Error error={error} /> : children;
};
