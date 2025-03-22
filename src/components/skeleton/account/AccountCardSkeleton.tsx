import React from 'react'
import Skeleton from '../../ui/Skeleton'

export default function AccountCardSkeleton() {
  return (
    <div className='grid items-center grid-cols-[10%,40%,15%,10%,20%,5%] bg-white rounded-full h-16 mb-3'>
        <div>
            <Skeleton classess='w-14 h-14 rounded-full ml-1.5 flex-none'/>
        </div>
        <div>
        <Skeleton classess='w-52 h-4 rounded-xl mb-2'/>
        <Skeleton classess='w-36 h-3 rounded-xl'/>
        </div>
        <div className='flex items-center gap-1'>
            <Skeleton classess='w-20 h-3.5 rounded-xl'/>
        </div>
        <div >
        <Skeleton classess='w-10 h-4 rounded-xl'/>
        </div>
        <div className='flex items-center gap-1'>
            <Skeleton classess='w-20 h-3.5 rounded-xl'/>
        </div>
        <div className='flex justify-end'>
            <Skeleton classess='w-10 h-3.5 rounded-xl mr-1.5'/>
        </div>
    </div>
  )
}
