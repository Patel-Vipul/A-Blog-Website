import React, {useState, useEffect} from 'react'
import {Link, useNavigate, useParams} from "react-router-dom"
import databaseService from '../Appwrite/database'
import storageService from '../Appwrite/storage'
import { Button,Container } from '../Components'
import parse from "html-react-parser"
import { useSelector } from 'react-redux'

function PostPage() {

    const [post, setPost] = useState(null);
    const {slug} = useParams();
    const navigate = useNavigate();

    const userData = useSelector(state => state.auth.userData);

    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(()=>{
        if(slug){
            databaseService.getPost(slug)
            .then((post)=>{
                if(post){
                    setPost(post);
                }
                else navigate("/")
            })
        }
    },[slug, navigate])

    const deletePost = () => {
        databaseService.deleteRow(post.$id)
        .then((status) => {
            if(status){
                storageService.deleteFile(post.featuredImage);
                navigate("/")
            }
        })
    }

    return post ? (
        <div className='py-8'>
            <Container>
                <div className='w-full flex justify-center mb-4 relative border rounded-xl'>
                    <img 
                        src = {storageService.previewFile(post.featuredImage)}
                        alt={post.title}
                        className='rounded-xl'
                        />

                        {isAuthor && (
                            <div className='absolute right-6 top-6'>
                                <Link 
                                    to={`/edit-post/${post.$id}`}
                                />
                                <Button bgColor='bg-red-500'
                                onclick={deletePost}>
                                    Delete
                                </Button>
                            </div>
                        )}
                </div>

                <div className='w-full mb-6'>
                        <h1 className='text-2xl font-bold'>
                            {post.title}
                        </h1>
                </div>

                <div className='browser-css'>
                    {parse(post.content)}
                </div>
            </Container>
        </div>
    ) : null
}

export default PostPage