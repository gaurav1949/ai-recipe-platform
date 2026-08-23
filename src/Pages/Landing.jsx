import React from 'react'
import Navigation from '@/components/Navigation'
import Main from '@/components/Main'
const Landing = () => {
  return (
    <div className='flex flex-col space-y-16'>
         <Navigation />
         <Main />
    </div>
  )
}

export default Landing