import Header from '@/components/font/Header'
import React from 'react'

type Props = {
    children: React.ReactNode
}

const FrontLayout = (props: Props) => {
  return (
      <div className='bg-gradient-to-b from-gray-50 to-white min-h-screen'>
        <Header/>
        {props.children}
        </div>
  )
}

export default FrontLayout