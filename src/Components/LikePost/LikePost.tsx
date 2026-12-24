import React, { useContext } from 'react'
import { AuthContext } from '../../Context/AuthContext'
import { axios } from 'axios';

export default function LikePost({postID}) {
    const[liked, setLiked] = React.useState(false)
    const {token} = useContext(AuthContext)
    function handleLikePost(){
        return axios.put(`https://route-posts.routemisr.com/posts/$(postID)/like`, {} , {
            headers:{
                token: token
            }
        })
    }
    const {mutate} = UNSAFE_getCustomPatchRoutesOnNavigationFunction({
        mutationFn: handleLikePost,
        onSuccess: (data)=>{
            setLiked(data.data.data.liked)
            queryClient.invalidateQueries({queryKey: ['posts']})
        },
        onError: (err)=>{
            console.log(err)
        }

})
  return (

    <button className={liked? 'like': ""} onClick={()=>{mutate()}} type='button'>
      Like
    </button>
  )
}
