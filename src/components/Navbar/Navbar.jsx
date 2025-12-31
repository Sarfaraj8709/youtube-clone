import React, { useState } from 'react'
import youtube from '../../assets/youtube.png'
import profile from '../../assets/profile.jpg'
import { Link, useNavigate } from 'react-router-dom'


function Navbar({setSidebar}) {

    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) =>{
        e.preventDefault()
        if(query.trim()){
            navigate(`/search/${query}`)
        }
    }

    return (
        <>
           
              <nav className='bg-[#282828]   top-0 sticky z-50 flex items-center h-14 w-full px-4 gap-2'>
                 <div className="nav-left  flex gap-4 items-center shrink-0 ">
                     <button className='rounded-full px-2 py-2 hover:bg-gray-600 ' onClick={() => setSidebar(pre => pre===false?true: false)}>
                        <i className="fa-solid fa-list text-white  "></i>
                     </button>
                     <Link to='/'>
                         <img src={youtube} className='w-8'></img>
                     </Link>
                 </div>
                   
                   {/* middle */}
                   <div className="flex flex-1 justify-center px-4 min-w-0">
                         <form
                           onSubmit={handleSearch}
                           className="flex w-full max-w-2xl"
                          >
                            <input
                             value={query}
                             onChange={(e) => setQuery(e.target.value)}
                             type="text"
                             placeholder="Search"
                             className="flex-1 min-w-0 border border-[#303030] bg-[#121212]
                                        outline-none focus:border-[#1c62b9] text-gray-50
                                      placeholder-gray-500 px-5 py-2 rounded-l-full"
                             />

                            <button
                             type="submit"
                             className="bg-[#222222] border border-l-0 border-[#303030]
                                          px-6 py-2 rounded-r-full hover:bg-[#2a2a2a]"
                            >
                                 <i className="fa-solid fa-magnifying-glass text-white"></i>
                            </button>
                       </form>
                  </div>
                 

                 <div className="nav-right flex items-center gap-2 shrink-0">
                    <button className='bg-gray-700 px-2.5 py-2 rounded-full hover:bg-gray-600'>
                        <i class="fa-solid fa-microphone text-white"></i>
                    </button>

                    <div className="hidden md:flex items-center px-3.5 bg-gray-700 py-2 rounded-l-full rounded-r-full hover:bg-gray-600 ">
                        <i className="fa-solid fa-plus text-white"></i>
                        <span className='text-white'>Create</span>
                    </div>

                     <button className=' px-2.5 py-2 rounded-full hover:bg-gray-600'>
                          <i className="fa-solid fa-bell text-white font-bold"></i>
                     </button>

                      <div className="w-7 rounded-full h-7 overflow-hidden">
                         <img src={profile} className='w-full h-full object-cover'/>
                      </div>
                 </div>

              </nav>
           
        </>
    )
}

export default Navbar
