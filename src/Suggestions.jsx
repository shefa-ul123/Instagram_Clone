import axios from 'axios';
import React, {useEffect, useState} from 'react'


function Suggestions() {

  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  
  useEffect(() => {
    fetch('http://localhost:3000/profile').
    then(data => data.json()).
    then(data => setProfile(data)).
    catch(error => console.log(error))

    fetch('http://localhost:3000/suggestions').
    then(data => data.json()).
    then(data => setSuggestions(data)).
    catch(error => console.log(error))

  }, [])


 const handleFollow = async (suggestion) => {
  axios.post('http://localhost:3000/followers', {
    username: suggestion.username,
    profilePic: suggestion.profilePic
  })
  .then(() => {
    alert('Followed');
  })
  .catch(err => console.log(err))
}


  return (
    <div>
      <div className='suggestions w-100 m-4'> 
        {profile ?
        <div className='d-flex '>
            <img className='dp rounded-circle' src={profile.profilePic} alt="pic" />
            <h5>{profile.username}</h5>
            <small className='text-primary ms-auto'>Switch</small>
        </div>

        :  <p>Loading...</p>
        }

        <div className='d-flex '>
          <p>Suggested for you</p>
          <b className='ms-auto'>See All</b>
        </div>

        <div>
          { suggestions.length > 0 ? (
          <div>
            {suggestions.map((suggestion) => (
                <div  key = {suggestion.id}> 
                    <div className='d-flex'>
                        <img className='dp rounded-circle' src={suggestion.profilePic} alt="pic" />
                        <h5>{suggestion.username}</h5>
                        <a className='text-primary ms-auto btn' onClick={() => {handleFollow(suggestion)}}>Follow</a>
                    </div>
                </div>
            ))}
          </div>
       ):(
          <div>
            Loading...
          </div>
       )}
        </div>

      </div>
      
    </div>
      

)
}

export default Suggestions
