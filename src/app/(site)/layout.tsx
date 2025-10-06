import React from 'react'
import { Navbar } from '@/components/navbar'

const SiteLayout = ({children}: {children:React.ReactNode}) => {
  return (
    <div>
      <Navbar />
      <div>{children}</div>
    </div>
  )
}

export default SiteLayout