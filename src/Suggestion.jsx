import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Suggestion = () => {

    const [profile,setProfile] = useState(null);
    const [suggestions,setSuggestions] = useState([]);

    const handlefollow = async(id,username) => {
        axios.post('http://localhost:3000/Followers', {"id":id, "username":username})
        .then(alert("Followed"))
        .carch(err => (console.log(err)))
    }


    useEffect(() =>
         { 
            fetch('http://localhost:3000/profile')
            .then((data) =>data.json( ))
            .then((data => setProfile(data)))
            .catch(err => console.log(err))
         },[]);

    useEffect (( ) => 
        {
            fetch('http://localhost:3000/suggestions')
            .then((data) => data.json())
            .then((data => setSuggestions(data)))
            .catch(err=> console.log(err))
            
        },[]);
  return (
    
    <>
    <div className='me-5 profile'>
    { profile ?
        <div className='d-flex'>
             <img className='profilepic me-2 rounded-circle' src={profile.profilePic} alt=""  title=''/>
           <p> {profile.username}</p>
           <h6 className='ms-auto'> Switch</h6>
        </div>
        :
        <p> Profile Pic Loading</p> 
    }
        <div className='pt-3 d-flex'>
            <p> Suggested for you </p>
            <b className='ms-auto'> See All</b>

        </div>
    </div>

    <div className='me-5 suggestions'>
        {suggestions.length > 0 ? ( 

            <div className='postfeed  '>
                {suggestions.map ((suggestion)=> (
                    <div className='individualpost ' key={suggestion.id}> 
                        <div className='d-flex py-1'> 
                            <img className='  profilepic rounded-circle' src={suggestion.profilePic} alt=""  title=''/>
                            <h6 className='px-2'> {suggestion.username} </h6>
                            <a onClick={()=>{handlefollow( suggestion.id,  suggestion.username)}} className="ms-auto text-primary"> Follow </a>
                        </div> 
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
    </>  
  )
}

export default Suggestion