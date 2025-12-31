import React from 'react'
import PlayVideo from '../PlayVideo/PlayVideo'
import Recommended from '../Recommended/Recommended'
import { useParams } from 'react-router-dom'

function Video({sidebar}) {

    const{videoId, categoryId} = useParams()

    return (
        <div className={`flex  bg-black/92 min-h-screen ${sidebar ? 'pl-60 ':'pl-0'} w-full h-screen overflow-x-hidden`}>
            
             <div className="flex flex-col lg:flex-row gap-6 px-4">

                  {/* LEFT: Video */}
                  <div className="w-full lg:flex-[69%]">
                        <PlayVideo videoId={videoId} />
               </div>

                    {/* RIGHT / BELOW: Recommended */}
                    <div className="w-full lg:flex-[31%]">
                        <Recommended categoryId={categoryId}/>
                     </div>

               </div>

        </div>
    )
}

export default Video
