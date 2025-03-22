import Skeleton from '@/components/ui/Skeleton'
import React from 'react'

export default function SidebarAccountsSkeleton() {
  return (
    
    Array(6).fill(null).map((_,index) => (
        <div key={index} className='flex gap-1.5 items-center p-2'>
            <Skeleton classess='w-9 h-9 rounded-md' />
            <Skeleton classess='w-20 h-3 rounded-md' />
        </div>
    ))
  )
}
