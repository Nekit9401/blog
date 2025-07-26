import styled from 'styled-components';
import { useServerRequest } from '../../hooks';
import { useEffect, useState } from 'react';
import { OPERATION_SERVER, PAGINATION_LIMIT } from '../../constants';
import { Pagination, PostCard } from './components';
import { getLastPageFromTotalCountPosts } from './utils';

const MainContainer = ({ className }) => {
	const [posts, setPosts] = useState([]);
	const [page, setPage] = useState(1);
	const [lastPage, setLastPage] = useState(1);
	const requestServer = useServerRequest();

	useEffect(() => {
		const fetchData = async () => {
			const {
				res: { posts, totalCountPosts },
			} = await requestServer(OPERATION_SERVER.FETCH_POSTS, page, PAGINATION_LIMIT);

			setPosts(posts);
			setLastPage(getLastPageFromTotalCountPosts(totalCountPosts));
		};

		fetchData();
	}, [page, requestServer]);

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
			{lastPage > 1 && <Pagination page={page} lastPage={lastPage} setPage={setPage} />}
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
