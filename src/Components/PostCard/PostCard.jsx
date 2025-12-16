import React from 'react'
import storageService from '../../Appwrite/storage'
import { Link } from 'react-router-dom'

function PostCard( {$id, title, featuredImage} ) {

  const imageUrl = featuredImage ? storageService.previewFile(featuredImage) : null
  console.log(imageUrl)
  return (
    <Link to={`/post/${$id}`}>
        <div className='w-full bg-gray-100 rounded-xl p-4'>
            <div className='w-full justify-center mb-4'>
                {imageUrl && 
                <img src={imageUrl}
                alt={title}
                className="rounded-xl w-full h-48 object-fit mb-4"
                />}
            </div>
            <h2
            className='rounded-xl text-black'>
                {title}
            </h2>
        </div>
    </Link>
  )
}

export default PostCard