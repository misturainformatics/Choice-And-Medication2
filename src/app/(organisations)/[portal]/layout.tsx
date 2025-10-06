import React from 'react'
import PortalNavbar from './components/portal-navbar'

const PortalLayout = async ({ children, params }: { children: React.ReactNode, params: Promise<{ portal: string }> }) => {

  return (
    <div>
      <PortalNavbar params={params} />
      <div className="">{children}</div>
    </div>
  )
}

export default PortalLayout