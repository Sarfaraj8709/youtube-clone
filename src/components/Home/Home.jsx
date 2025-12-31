import React, { useState } from 'react'
import Sidebar from '../Sidebar/Sidebar'
import Feed from '../Feed/Feed'

function Home({sidebar}) {

    const [category, setCategory] = useState(0)

    return (
        <>
           <div className="flex">
                 <Sidebar sidebar={sidebar} category={category} setCategory={setCategory}/>
                 <div className={`flex-1 bg-[#282828] ${sidebar ? 'opacity-90' : 'opacity-100'}`}>
                    <Feed sidebar={sidebar} category={category} setCategory={setCategory}/>
                </div>
           </div>
        </>
    )
}

export default Home
