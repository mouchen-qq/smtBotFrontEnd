import Navbar from '@/layouts/panel/Navbar'
import SideBar from '@/layouts/panel/SideBar'
import { PanelProvider } from '@/providers/PanelProvider';
import React from 'react'

interface paramsProps {
  pageid:string
}

export default function Layout({
    children,
    params 
  }: Readonly<{
    children: React.ReactNode;
    params: paramsProps
  }>) {
  return (
    <PanelProvider pageid={params.pageid}>
      <div className="min-h-screen">
          <Navbar />
          <div className="flex min-h-[calc(100vh-64px)]">
              <SideBar />
              <div className='w-full bg-zinc-100 rounded-tl-3xl p-5'>
                  {children}
              </div>
          </div>
      </div>
    </PanelProvider>
  )
}
