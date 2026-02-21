import React, {useState, useEffect} from 'react'

function Posts() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {

    fetch('http://localhost:3000/posts').   //fetch the data from the json server
    then((data) => data.json()).            //convert the data to json format
    then((data) => setPosts(data)).         //set the data to the state variable (set the data to posts)
    catch(error => console.log(error))      //catch any error that occurs during the fetch process and log it to the console 

  }, []);

  return (
    <div className='d-flex justify-content-center'>
       { posts.length > 0 ? (
          <div>
            {posts.map((post) => (
                <div className='my-3' key = {post.id}> 
                    <div className='d-flex'>
                        <img className='dp rounded-circle' src={post.user.profilePic} alt="pic" />
                        <h5>{post.user.username}</h5>
                    </div>

                    <div>
                        <img className='post-image' src={post.image} alt="post-image" />
                    </div>

                    <div>
                        <i className="bi bi-heart"></i>
                        <i className="bi bi-chat"></i>
                        <i className="bi bi-send"></i>
                    </div>

                    <div>
                        <b>{post.likes} Likes</b>
                    </div>

                    <p>
                        {post.caption}
                    </p>
                        
                    
                </div>
            ))}
          </div>
       ):(
          <div>
            Loading posts...
          </div>
       )}
    </div>
  )
}

export default Posts
