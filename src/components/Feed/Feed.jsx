import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { API_KEY, valueConvertor } from '../../../data';
import moment from 'moment/moment';


function Feed({ sidebar,category }) {

  const [data, setData] = useState([]);

  const fetchFeedData = async() =>{
     const feedVideoList_url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&regionCode=IN&maxResults=100000&videoCategoryId=${category}&key=${API_KEY}`
     await fetch(feedVideoList_url).then(res => res.json()).then(data => setData(data.items));
  }

  useEffect(() => {
       fetchFeedData()
  },[category])

  return (
    <div className={`grid justify-center gap-4 p-4 
      ${sidebar ? 'gap-8 lg:gap-10' : 'gap-4 lg:gap-6'} 
      grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3`}>
      
      {data.map((item, index) => (
        <div key={index} className="relative  group cursor-pointer overflow-hidden rounded-md">
          
          {/* Card content */}
          
          <Link to={`/video/${item.snippet.categoryId}/${item.id}`} className="w-full">
            <div className='aspect-video overflow-hidden'>
              <img 
                src={item.snippet.thumbnails.high.url} 
                className='w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-105' 
                loading="lazy"
                alt={item.snippet.title}
              />
            </div>

             <h3 className='text-white text-xl mt-2'>{item.snippet.title}</h3>
             <p className='text-white'>{valueConvertor(item.statistics.viewCount)} views &bull; {moment(item.snippet.publishedAt).fromNow()}</p>

          </Link>
        </div>

      ))}
    </div>
  )
}

export default Feed
