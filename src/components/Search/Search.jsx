import React, { useState,useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { API_KEY } from '../../../data';

function Search({videoId,categoryId}) {

    const {query} = useParams();
    const [results, setResults] = useState([]);

//     useEffect(() => {
//     fetch(
//       `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=20&q=${query}&key=${API_KEY}`
//     )
//       .then(res => res.json())
//       .then(data => setResults(data.items))
//   }, [query])

 useEffect(() => {
     // First: search videos
     fetch(
       `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=20&q=${query}&key=${API_KEY}`
     )
       .then(res => res.json())
       .then(data => {
         const videoIds = data.items.map(item => item.id.videoId).join(',');
         // Second: fetch categoryId for each video
         fetch(
           `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${videoIds}&key=${API_KEY}`
         )
           .then(res => res.json())
           .then(videoData => {
             // Merge categoryId into each video
             const mergedResults = data.items.map(item => {
               const videoDetails = videoData.items.find(v => v.id === item.id.videoId);
               return {
                 ...item,
                 categoryId: videoDetails?.snippet?.categoryId || '0'
               };
             });
             setResults(mergedResults);
           });
       });
   }, [query]);



    return (
        <>
           <div className="grid lg:grid-cols-3 p-4 bg-[#2a2a2a] flex-wrap">
             {results.map(item => (
                <Link to={`/video/${item.categoryId}/${item.id.videoId}`} key={item.id.videoId} className="flex gap-3 mb-4">
                  <img
                    src={item.snippet.thumbnails.medium.url}
                    className="w-40 rounded-lg"
                  />
                    <div>
                     <h3 className="text-white font-semibold">
                        {item.snippet.title}
                     </h3>
                      <p className="text-gray-400 text-sm">
                         {item.snippet.channelTitle}
                     </p>
                  </div>
              </Link>
      ))}
    </div>
        </>
    )
}

export default Search
