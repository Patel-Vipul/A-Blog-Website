import React,{useState, useEffect} from 'react'
import { Container, PostForm } from '../Components'
import databaseService from '../Appwrite/database'
import { useNavigate, useParams } from 'react-router-dom';

function EditPostPage() {

    const [post, setPost] = useState();
    const {slug} = useParams;
    const navigate = useNavigate();

    useEffect(()=>{
        if(slug){
            databaseService.getPost(slug)
            .then((post)=>{
                if(post){
                    setPost(post);
                }
            })
        }

    },[navigate,slug])

  return post ? (
    <div className='py-8'>
        <Container>
            <PostForm post={post}/>
        </Container>
    </div>
  ) : null
}

export default EditPostPage