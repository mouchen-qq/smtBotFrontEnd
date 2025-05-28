import Skeleton from '@/components/ui/Skeleton'
import React from 'react'

export default function AccountListSkeleton() {
  return (
    <div className='pb-6'>
        <div className='flex justify-end mb-3'>
            <Skeleton classess='w-2/5 h-4 rounded-full' />
        </div>
        {Array(6).fill(null).map((_,index) => (
            <Skeleton key={index} classess='w-full h-16 rounded-full mb-3' />
        ))}
    </div>
  )
}
