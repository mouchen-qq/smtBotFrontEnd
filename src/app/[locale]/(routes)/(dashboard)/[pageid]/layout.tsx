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
          <div className="flex md:min-h-[calc(100vh-64px)] min-h-screen">
              <SideBar />
              <div className='w-full bg-zinc-100 md:ltr:rounded-tl-3xl md:rtl:rounded-tr-3xl md:p-5 p-3 md:pt-3 pt-[76px]'>
                  {children}
              </div>
          </div>
      </div>
    </PanelProvider>
  )
}
