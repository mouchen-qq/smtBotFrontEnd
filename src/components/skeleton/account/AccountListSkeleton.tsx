import Skeleton from '@/components/ui/Skeleton'
import React from 'react'
import AccountCardSkeleton from './AccountCardSkeleton'

export default function AccountListSkeleton() {
  return (
    <div className='pb-6'>
        {/* <div className='flex items-center justify-end gap-3 mb-10'>
            <Skeleton classess='w-1/2 h-10 rounded-lg' />
            <Skeleton classess='w-40 h-10 rounded-lg' />
        </div> */}
        {/* <div>
          <div className='grid grid-cols-[50%,20%,20%,10%] py-3 text-zinc-600 text-sm font-semibold'>
              <div></div>
              <Skeleton classess='w-16 h-4 rounded-lg' />
              <Skeleton classess='w-16 h-4 rounded-lg' />
              <Skeleton classess='w-16 h-4 rounded-lg' />
          </div>
        </div> */}
        {Array(6).fill(null).map((_,index) => (
            <AccountCardSkeleton key={index} />
        ))}
    </div>
  )
}
