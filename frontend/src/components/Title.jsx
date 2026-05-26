import React from 'react';

const Title = ({text1, text2}) => {
  return (
    <div className='text-center'>
      <h2 className='text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-800 tracking-tight inline-flex items-center gap-2'>
        <span className='w-8 sm:w-12 h-[2px] bg-gray-700'></span>
        <span className='text-purple-600'>{text1}</span>{' '}
        <span className='text-gray-900'>{text2}</span>
        <span className='w-8 sm:w-12 h-[2px] bg-gray-700'></span>
      </h2>
    </div>
  )
}

export default Title;