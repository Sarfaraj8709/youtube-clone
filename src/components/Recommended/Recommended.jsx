import React, { useEffect, useState } from 'react'
import { API_KEY, valueConvertor } from '../../../data';
import moment from 'moment';
import { Link } from 'react-router-dom';


function Recommended({categoryId}) {

    const [recommended, setRecommended] = useState([]);

    const fetchRecommendedData = async() =>{
        const recommended_url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=100&regionCode=IN&videoCategoryId=${categoryId}&key=${API_KEY}`
        await fetch(recommended_url).then(res => res.json()).then(data => setRecommended(data.items))
    }

    useEffect(() => {
         fetchRecommendedData()
    },[categoryId])

    return (
        <>
           {recommended.map((item,index)=>{
              return(
                   <Link to={`/video/${categoryId}/${item.id}`} key={index} className="mt-5 shrink-0 space-x-2 flex">
                       <div className="w-80 h-24 rounded-xl overflow-hidden ">
                         <img src={item.snippet.thumbnails.medium.url} />
                      </div>

                       <div className=" ">
                          <p className='text-white font-semibold'>{item.snippet.title}</p>
                          <h3 className='text-[#ccc] text-[0.9em]'>{item.snippet.channelTitle}</h3>
                          <p className='text-[#ccc] text-[0.9em]'>{valueConvertor(item.statistics.viewCount)} &bull; {moment(item.snippet.publishedAt).fromNow()}</p>
                       </div>
                 </Link>
              )
           })}
          
        </>
    )
}

export default Recommended
