import React from 'react'

const Loading = () => {
  return (
    <div className='w-screen h-screen flex justify-center items-center gap-4'>
        <div className='loading1 size-4 bg-black rounded-full'></div>
        <div className='loading2 size-4 bg-black rounded-full'></div>
        <div className='loading3 size-4 bg-black rounded-full'></div>
    </div>
  )
}

export default Loading
