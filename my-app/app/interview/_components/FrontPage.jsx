import React from 'react'
import AddNewInterview from './AddNewInterview'

const FrontPage = () => {
  return (
    <div className='p-10'>
        {/* <h2 className='font-bold text-2xl'>Dashboard</h2> */}
        <h2 className="text-2xl font-extrabold tracking-wide">
          Create and Start your AI Mock
        </h2>
            <div className='grid grid-cols-1 md:grid-cols-3 my-5'>
                <AddNewInterview />
            </div>
    </div>
  )
}

export default FrontPage