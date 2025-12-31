import React, { useEffect, useState } from 'react'
import video1 from '../../assets/video1.mp4'
import profile from '../../assets/profile.jpg'
import { API_KEY, valueConvertor } from '../../../data';

function PlayVideo({videoId}) {

   const [apiData, setApiData] = useState(null);
   const [channelData, setChannelData] = useState(null)
   const [commentData, setCommentData] = useState([])

   const fetchPlayVideoData = async() =>{
      const playVideo_url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&id=${videoId}&key=${API_KEY}`
      await fetch(playVideo_url).then(res => res.json()).then(data => setApiData(data.items[0]))
   }

   const fetchChannelData = async() =>{
      // channel data
       const channel_url = `https://www.googleapis.com/youtube/v3/channels?part=snippet,contentDetails,statistics&id=${apiData.snippet.channelId}&key=${API_KEY}`
       await fetch(channel_url).then(res => res.json()).then(data => setChannelData(data.items[0]))

       // comment data
       const comment_url = `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet,replies&videoId=${videoId}&key=${API_KEY}`
       await fetch(comment_url).then(res => res.json()).then(data => setCommentData(data.items))
   }

   useEffect(() =>{
      if(videoId){
          fetchPlayVideoData()
      }
   },[videoId])

   useEffect(() => {
       if(apiData){
         fetchChannelData();
       }
   },[apiData])

    return (
    <>
    {/* full */}
        <div className="px-4 mt-5 flex-basis-[69%] " >
              {/* <video src={video1} controls autoPlay muted></video> */}
              <div className="w-full max-w-5xl aspect-video">
                 <iframe className='w-full h-full rounded-xl' src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} title="Coke Studio Season 8| Tajdar-e-Haram| Atif Aslam" frameborder="0" allow=" autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen ></iframe>
              </div>
              <h3 className='text-white text-2xl font-semibold mt-2.5'>{apiData?apiData.snippet.title:"Title"}</h3>

               {/* subscribe profile */}
               <div className="flex items-center justify-between mt-3 w-full flex-wrap gap-y-3">

                       {/* LEFT SIDE */}
                      <div className="flex items-center gap-3 min-w-0">
                           <div className="w-9 h-9 rounded-full overflow-hidden">
                              <img src={channelData ? channelData.snippet.thumbnails.medium.url:{profile}} className="w-full h-full object-cover" />
                            </div>

                          <div className="flex flex-col leading-tight">
                                <h3 className="text-white font-semibold">{apiData ? apiData.snippet.channelTitle : "Sarfaraj"}</h3>
                                <span className="text-gray-400 text-sm">{valueConvertor(channelData ? channelData.statistics.subscriberCount:"")} Subscribers</span>
                           </div>

                          <button className="bg-white text-black px-4 py-2 rounded-full font-semibold hover:bg-gray-300">
                             Subscribe
                          </button>
                       </div>

                       {/* RIGHT SIDE */}
                       <div className="flex items-center gap-2 shrink-0">

                            {/* Like / Dislike */}
                           <div className="flex items-center bg-[#282828] rounded-full overflow-hidden">
                               <button className="flex items-center gap-1 px-4 py-2 hover:bg-[#3a3a3a]">
                                 <i className="fa-regular fa-thumbs-up text-white"></i>
                                 <span className="text-white text-sm">{apiData ? valueConvertor(apiData.statistics.likeCount):'100K'}</span>
                               </button>

                           <div className="w-px bg-gray-600"></div>

                              <button className="px-4 py-2 hover:bg-[#3a3a3a]">
                                 <i className="fa-regular fa-thumbs-down text-white"></i>
                              </button>
                         </div>

                          {/* Share */}
                              <button className="flex items-center gap-2 px-4 py-2 bg-[#282828] rounded-full hover:bg-[#3a3a3a]">
                                 <i className="fa-regular fa-share-from-square text-white"></i>
                                  <span className="text-white">Share</span>
                             </button>

                          {/* 3 dots */}
                        <button className="px-3 py-2 bg-[#282828] rounded-full hover:bg-[#3a3a3a]">
                             <i className="fa-solid fa-ellipsis text-white"></i>
                        </button>

                      </div>
               </div>
          
                  {/* video details/ views*/}
                   <div className=" w-full max-w-full bg-[#2a2a2a] mt-4 px-2.5 py-1.5 rounded-lg overflow-hidden">
                      <p className='text-white'>1M &bull; a day ago</p>
                      <p className='text-white'>{apiData ? apiData.snippet.description.slice(0,250) :"description is loading"}</p>
                   </div>

                   {/* comments   */}

                    {commentData.map((item, index) =>{
                         return(
                             <div key={index} className="flex mt-3">
                                 <div className="w-7 h-7 rounded-full overflow-hidden shrink-0">
                                    <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} className='block w-full h-full object-cover'/>
                                 </div>

                                 <div className="ml-2">
                                    <h3 className='text-white font-semibold'>{item.snippet.topLevelComment.snippet.authorDisplayName}</h3>
                                     <p className='text-white text-[0.8em] lg:text-[0.9em]'>{item.snippet.topLevelComment.snippet.textDisplay}</p>
                                
                                   {/* like dislike in comment */}
                                     <div className="space-x-3 mt-3">
                                          <button className='space-x-1'>
                                           <i className="fa-regular fa-thumbs-up text-white"></i>
                                           <span className='text-white'>{valueConvertor(item.snippet.topLevelComment.snippet.likeCount)}</span>
                                          </button>
                                 
                                            <button>
                                               <i className="fa-regular fa-thumbs-up text-white"></i>
                                             </button>
                                     </div>
                               </div>

                         
                           </div>
                         )
                       })}
                    

         </div>
     </>
    )
}

export default PlayVideo
