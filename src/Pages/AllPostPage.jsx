import React, { useEffect } from 'react'
import { Container, PostCard as PostCardComponent } from "../Components/index"
import databaseService from '../Appwrite/database'
import { useSelector, useDispatch } from 'react-redux';
import { setPosts } from '../Store/postSlice';

function AllPostPage() {
    const dispatch = useDispatch();
    const posts = useSelector((state) => state.posts.posts);

    useEffect(() => {
        databaseService.getPosts()
            .then((response) => {
                if(response && response.rows) {
                    dispatch(setPosts(response.rows));
                }
            })
    }, [dispatch])


    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts.length > 0 ? posts.map((post) => (
                        <div key={post.$id} className='p-2 w-1/4'>
                            <PostCardComponent {...post}/>
                        </div>
                    )) : 
                    <p>
                        No Posts Found
                    </p>}
                </div>
            </Container>
        </div>
    )
}

export default AllPostPage