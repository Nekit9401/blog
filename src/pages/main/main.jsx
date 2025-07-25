import styled from 'styled-components';
import { useServerRequest } from '../../hooks';
import { useEffect, useState } from 'react';
import { OPERATION_SERVER } from '../../constants';
import { PostCard } from './components';

const MainContainer = ({ className }) => {
	const [posts, setPosts] = useState([]);
	const requestServer = useServerRequest();

	useEffect(() => {
		const fetchData = async () => {
			const posts = await requestServer(OPERATION_SERVER.FETCH_POSTS);

			setPosts(posts.res);
		};

		fetchData();
	}, [requestServer]);

	return (
		<div className={className}>
			<div className='post-list'>
				{posts.map(({ id, title, imageUrl, publishedAt, commentsCount }) => (
					<PostCard
						key={id}
						id={id}
						title={title}
						imageUrl={imageUrl}
						publishedAt={publishedAt}
						commentsCount={commentsCount}
					/>
				))}
			</div>
		</div>
	);
};

export const Main = styled(MainContainer)`
	& .post-list {
		display: grid;
		grid-template-columns: repeat(3, 280px);
		gap: 40px;
		padding: 40px;
	}
`;
