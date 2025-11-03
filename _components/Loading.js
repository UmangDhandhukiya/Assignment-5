import React from 'react'

/**
 * Renders a simple animated loading screen component.
 * Parameters: None.
 * This component displays three small animated circles (likely styled via CSS/Tailwind animation classes not visible here) centered on the screen to indicate that data is being loaded or processed.
 */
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
