import React from 'react'

function About() {
  return (
    <div>
        
        <h1 className='text-black text-3xl'>
            About Myself
        </h1>
        <div className='flex md:grid gap-4'>
            {/*image*/}
            <div className='w-50% border border-black p-4'></div>
            <img src={'https://static.vecteezy.com/system/resources/previews/030/258/039/large_2x/beautiful-nature-wallpaper-hd-wallpaper-ai-generated-free-photo.jpg'} alt="logo"></img>
        </div>
      
    </div>    
  )
}

export default About
