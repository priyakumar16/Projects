import React, { useEffect, useState } from 'react'
import axios from 'axios'
 
const Profile = () => {

  const [Profile,setProfile] = useState (null);
  const [followers,setFollowers] = useState([]);
  const [unfollwed,setUnfollwed] = useState(0);

  
  // update the values
  function profileonchange(e)
  { 
    setProfile(prev => ({
      ...prev,
      [e.target.name] : e.target.value
      })
    )
  }
  const profileupdate = async () => {
    axios.put(('http://localhost:3000/profile'),Profile)
    .then(console.log(updated))
    .catch(err=>(console.log(err)))
  }

  const handleunfollow = async (id) => {
    axios.delete(`http://localhost:3000/Followers/${id}`)
    .then(alert("unfollwed"))
    .then(setUnfollwed(!unfollwed))
    .catch(err=>(console.log(err)))
  }

  useEffect( ()=> 
  {
    axios.get('http://localhost:3000/profile')
    .then(data => { setProfile(data.data); console.log(data) } )
    .catch(err => (console.log(err) ))

    //create
    axios.get('http://localhost:3000/Followers')
    .then(data => { setFollowers(data.data); console.log(data) } )
    .catch(err => (console.log(err) )) 

  }, [unfollwed])

  return (
     //update
    <div>
      { Profile ? (
        <div className='container m-5'> 
           <img className='rounded-circle' src={Profile.profilePic} alt='' title='profile' />
           <h5> {Profile.username}</h5>
           <input className="form-control mb-10 " type='text' name='username' value= {Profile.username} onChange={profileonchange}  />
          <input className="form-control " type='text' name='profilePic' value= {Profile.profilePic}  onChange={profileonchange}  />
          <button className='btn btn-secondary' onClick={profileupdate}> Update </button> 
        </div>

      ) : (
        <div> <p> Profile Loading</p> </div>

      )
      } 


      {followers.length > 0 ? (  
        followers.map(follower => ( 
          <div className='container d-flex mt-2' key={follower.id}>
            {follower.username}
            <button  className='ms-auto btn btn-primary' onClick={()=>{handleunfollow(follower.id)}}> Unfollow </button>
          </div>

        ))

      ) : ( 
       <div>   Unfollwed  </div>
      
      )

      }

    </div>

  )
}

export default Profile