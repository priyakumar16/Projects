import React, { useEffect, useState } from 'react'

const Posts = () => {

const [posts, setPosts] = useState([]);

 useEffect ( () => {
    fetch ('http://localhost:3000/post')
    .then((data) => data.json())
    .then((data => setPosts(data)))
    .catch(err => console.log(err))
},[]);


  return (
    <div> 

        {posts.length > 0 ? ( 

            <div className='postfeed p-5'>
                {posts.map ((post)=> (
                    <div className='individualpost p-3' key={post.id}> 
                        <div className='d-flex'> 
                            <img className='w-5 rounded-circle' src={post.profilePic} alt=""  title=''/>
                            <h6 className='px-2'> {post.username} </h6>
                            <i className="ms-auto bi bi-three-dots"></i>
                        </div>
                        <div className='postimage mt-3 mb-3'>
                            <img className='mx-auto d-block' src={post.imageUrl} alt='story' title='Story' />
                        </div>
                        <div className='d-flex pt-3'>
                            <i className="bi bi-heart d-block"> </i> 
                            <i className="bi bi-chat px-3"></i>
                            <i className="bi bi-send"></i>
                        </div>
                        <div className='like pt-1'> <b> {post.likes} Likes </b></div>
                        <div className='caption pt-1'> {post.caption}  </div>
                        <div className='tag pt-1'>  {post.tags} </div>
                    </div> 
                 )
                
                )}

            </div>


        ) : (

            <div>
                Loading Post
            </div>
        )}

    </div>

)
}

export default Posts