import React, { useState } from 'react'

function Sidebar({sidebar, category, setCategory}) {

//     const[active, setActive] = useState(null);

    return (
        <>
            <div className={`fixed top-14 left-0 bg-[#282828] transition-all duration-300 h-screen z-40 overflow-hidden ${sidebar ? 'w-60' : 'w-0'} `}>
                 
                  <div onClick={() => setCategory(0)} className={`flex px-2 py-2 space-x-4 items-center mt-2 mx-2 hover:bg-gray-600 rounded-l-full rounded-r-full transition ${sidebar ? 'hover:bg-gray-600':''} ${category===0?'bg-gray-600':''}`} >
                       <i className={`fa-solid fa-house text-white font-bold text-xl ${sidebar? 'block':'hidden'}`}></i>
                       <p className={`text-white ${sidebar ? 'block':'hidden'} font-semibold `}>Home</p>
                  </div>

                  <div onClick={() => setCategory(24)} className={`flex px-2 py-2 space-x-4 items-center mt-2 mx-2 hover:bg-gray-600 rounded-l-full rounded-r-full transition ${sidebar ? 'hover:bg-gray-600':''}  ${category===24?'bg-gray-600':''}`}>
                       <i className={`fa-solid fa-tv text-white font-bold text-xl ${sidebar? 'block':'hidden'}`}></i>
                       <p className={`text-white ${sidebar ? 'block':'hidden'} font-semibold `}>Entertainment</p>
                  </div>

                  <div onClick={() => setCategory(17)} className={`flex px-2 py-2 space-x-4 items-center mt-2 mx-2 hover:bg-gray-600 rounded-l-full rounded-r-full transition ${sidebar ? 'hover:bg-gray-600':''}  ${category===17?'bg-gray-600':''}`}>
                       <i className={`fa-solid fa-person-biking text-white font-bold text-xl ${sidebar? 'block':'hidden'}`}></i>
                       <p className={`text-white ${sidebar ? 'block':'hidden'} font-semibold `}>Sports</p>
                  </div>

                  <div onClick={() => setCategory(10)} className={`flex px-2 py-2 space-x-4 items-center mt-2 mx-2 hover:bg-gray-600 rounded-l-full rounded-r-full transition ${sidebar ? 'hover:bg-gray-600':''}  ${category===10?'bg-gray-600':''}`}>
                       <i className={`fa-solid fa-music text-white font-bold text-xl ${sidebar? 'block':'hidden'}`}></i>
                       <p className={`text-white ${sidebar ? 'block':'hidden'} font-semibold `}>Music</p>
                  </div>

                  <div onClick={() => setCategory(20)} className={`flex px-2 py-2 space-x-4 items-center mt-2 mx-2 hover:bg-gray-600 rounded-l-full rounded-r-full transition ${sidebar ? 'hover:bg-gray-600':''}  ${category===20?'bg-gray-600':''}`}>
                       <i className={`fa-solid fa-gamepad text-white font-bold text-xl ${sidebar? 'block':'hidden'}`}></i>
                       <p className={`text-white ${sidebar ? 'block':'hidden'} font-semibold `}>Game</p>
                  </div>

                  <div onClick={() => setCategory(2)} className={`flex px-2 py-2 space-x-4 items-center mt-2 mx-2 hover:bg-gray-600 rounded-l-full rounded-r-full transition ${sidebar ? 'hover:bg-gray-600':''}  ${category===2?'bg-gray-600':''}`}>
                       <i className={`fa-solid fa-car text-white font-bold text-xl ${sidebar? 'block':'hidden'}`}></i>
                       <p className={`text-white ${sidebar ? 'block':'hidden'} font-semibold `}>Automobiles</p>
                  </div>

                  <hr className='my-3  h-[0.5px] bg-gray-500 border-0'/>

                  {/* subscribed */}
                  <div className="">
                      <h3 className='text-white text-xl mx-3'>Subscribed</h3>

                      <div className="flex mx-3 mt-3  space-x-3 items-center transition hover:bg-gray-600 rounded-r-lg rounded-l-lg">
                            <div className="w-10 h-10 rounded-full overflow-hidden">
                                 <img src='https://cdn.dribbble.com/userupload/32847505/file/original-d422f405bd3e363cf13cfa9483dd0941.png?format=webp&resize=800x600&vertical=center' className='w-full h-full object-cover'></img>
                            </div>
                           <p className='text-white text-[1.2em]'>Mr Beast</p>
                      </div>

                      <div className="flex mx-3  mt-3  space-x-3 items-center transition hover:bg-gray-600 rounded-r-lg rounded-l-lg">
                            <div className="w-10 h-10 rounded-full overflow-hidden">
                                 <img src='https://images.seeklogo.com/logo-png/31/1/t-series-logo-png_seeklogo-310761.png' className='t-series w-full h-full object-cover'></img>
                            </div>
                           <p className='text-white text-[1.2em]'>T-Series</p>
                      </div>

                      <div className="flex mx-3 mt-3  space-x-3 items-center transition hover:bg-gray-600 rounded-r-lg rounded-l-lg">
                            <div className="w-10 h-10 rounded-full overflow-hidden">
                                 <img src='https://images.seeklogo.com/logo-png/35/2/webtoon-logo-png_seeklogo-356597.png' className='webtoon w-full h-full object-cover'></img>
                            </div>
                           <p className='text-white text-[1.2em]'>Webtoon</p>
                      </div>

                      <div className="flex mx-3 mt-3  space-x-3 items-center transition hover:bg-gray-600 rounded-r-lg rounded-l-lg">
                            <div className="w-10 h-10 rounded-full overflow-hidden">
                                  <img src='https://cdn.dribbble.com/userupload/21230926/file/original-8b9e992268c3af0bdb130b8b80acbe0c.jpg?resize=752x564&vertical=center' className='pikachu w-full h-full object-cover'></img>
                            </div>
                           <p className='text-white text-[1.2em]'>Pokemon</p>
                      </div>

                     <hr className='my-3 border-0 h-[0.5px] bg-gray-500'/>
                  </div>

            </div>
        </>
    )
}

export default Sidebar
