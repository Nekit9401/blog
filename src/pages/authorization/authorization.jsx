import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { server } from '../../bff';
import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { Input, Button, H2 } from '../../components';
import { Link, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { resetLogout, setUSer } from '../../redux/actions';
import { selectUserRole, selectWasLogout } from '../../redux/selectors';
import { ROLE } from '../../constants';

const authFormSchema = yup.object().shape({
	login: yup
		.string()
		.required('Заполните Логин')
		.matches(/^\w+$/, 'Неверно заполнен Логин. Допускаются только буквы и цифры')
		.min(3, 'Неверно заполнен Логин. Минимум 3 символа')
		.max(15, 'Неверно заполнен Логин. Максимум 15 символов'),

	password: yup
		.string()
		.required('Заполните Пароль')
		.matches(/^[\w#%]+$/, 'Неверно заполнен Пароль. Допускаются буквы, цифры и знаки # %')
		.min(6, 'Неверно заполнен Пароль. Минимум 6 символа')
		.max(20, 'Неверно заполнен Пароль. Максимум 20 символов'),
});

const StyledLink = styled(Link)`
	text-align: center;
	text-decoration: underline;
	margin: 20px 0;
	font-size: 18px;
`;

const ErrorMessage = styled.div`
	font-size: 18px;
	margin-top: 10px;
	padding: 10px;
	background-color: #fcadad;
`;

const AuthorizationContainer = ({ className }) => {
	const {
		register,
		reset,
		handleSubmit,
		formState: { errors },
	} = useForm({
		defaultValues: {
			login: '',
			password: '',
		},
		resolver: yupResolver(authFormSchema),
	});

	const [serverError, setServerError] = useState(null);

	const dispatch = useDispatch();
	const wasLogout = useSelector(selectWasLogout);
	const previousWasLogout = useRef(wasLogout);
	const roleId = useSelector(selectUserRole);

	useEffect(() => {
		if (previousWasLogout.current !== wasLogout) {
			reset();

			dispatch(resetLogout);
		}

		previousWasLogout.current = wasLogout;
	}, [dispatch, reset, wasLogout]);

	const onSubmit = async ({ login, password }) => {
		const response = await server.authorize(login, password);
		const { error, res } = response;
		if (error) {
			setServerError(`Ошибка запроса: ${error}`);
			return;
		}

		dispatch(setUSer(res));
	};

	const formError = errors?.login?.message || errors?.password?.message;
	const errorMessage = formError || serverError;

	if (roleId !== ROLE.GUEST) {
		return <Navigate to='/' />;
	}

	return (
		<div className={className}>
			<H2>Авторизация</H2>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Input
					type='text'
					placeholder='Логин...'
					{...register('login', {
						onChange: () => setServerError(null),
					})}
				/>
				<Input
					type='password'
					placeholder='Пароль...'
					{...register('password', {
						onChange: () => setServerError(null),
					})}
				/>
				<Button type='submit' disabled={!!formError}>
					Авторизоваться
				</Button>
				{errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
				<StyledLink to='/register'>Регистрация</StyledLink>
			</form>
		</div>
	);
};

export const Authorization = styled(AuthorizationContainer)`
	display: flex;
	flex-direction: column;
	align-items: center;

	& > form {
		display: flex;
		flex-direction: column;
		width: 260px;
	}
`;
