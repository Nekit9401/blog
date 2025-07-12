import styled from 'styled-components';
import { H2, Icon, Input } from '../../../../components';
import { SpecialPanel } from '../special-panel/special-panel';
import { useRef } from 'react';
import { sanitezeContent } from './utils';
import { useDispatch } from 'react-redux';
import { savePostAsync } from '../../../../redux/thunks';
import { useServerRequest } from '../../../../hooks';
import { useNavigate } from 'react-router-dom';

const PostFormContainer = ({ className, post }) => {
	const { id, title, imageUrl, content, publishedAt } = post;

	const dispatch = useDispatch();
	const navigate = useNavigate();
	const requestServer = useServerRequest();

	const imageRef = useRef(null);
	const titleRef = useRef(null);
	const contentRef = useRef(null);

	const onSave = async () => {
		const newImageUrl = imageRef.current.value;
		const newTitle = titleRef.current.value;
		const newContent = contentRef.current.value;

		await dispatch(
			savePostAsync(requestServer, { id, imageUrl: newImageUrl, title: newTitle, content: newContent }),
		);

		navigate(`/post/${id}`);
	};

	return (
		<div className={className}>
			<Input ref={imageRef} defaultValue={imageUrl} placeholder='Ссылка на изображение...' />
			<Input ref={titleRef} defaultValue={title} placeholder='Заголовок...' />
			<SpecialPanel
				publishedAt={publishedAt}
				margin={'10px 0 20px'}
				iconEditButton={'fa-floppy-o'}
				onEditButton={onSave}
			/>

			<textarea ref={contentRef} defaultValue={content} className='post-text' />
		</div>
	);
};

export const PostForm = styled(PostFormContainer)`
	& img {
		float: left;
		margin: 0 20px 16px 0;
	}

	& .post-text {
		font-size: 18px;
		white-space: pre-line;
		width: 100%;
		min-height: 400px;
		resize: vertical;
		font-family: inherit;
		padding: 10px;
		border: 1px solid #ccc;
		border-radius: 4px;
	}
`;
