import Skeleton from '@/components/ui/Skeleton'
import React from 'react'

export default function UserFbPagesListSkeleton() {
  return (
    <div className='flex items-center justify-between gap-2 w-full mb-5'>
        <div className='flex items-center gap-2'>
            <Skeleton classess='w-12 h-12 rounded-xl flex-none'/>
            <Skeleton classess='w-36 h-3 rounded-xl'/>
        </div>
        <div>
        <Skeleton classess='w-16 h-8 rounded-xl'/>
        </div>
    </div>
  )
}
