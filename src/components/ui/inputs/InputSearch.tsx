import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import React from 'react'

interface InputSearchProps {

}

const InputSearch:React.FC<InputSearchProps> = () => {
  return (
    <div className="relative">
        <div className="absolute inset-y-0 left-1 flex items-center ps-3 pointer-events-none">
            <MagnifyingGlassIcon className="h-4 w-4 text-gray-500" />
        </div>
        <input 
            type="search" 
            id="default-search" 
            autoComplete='off' 
            className="bg-zinc-100 pl-12 pr-4 py-2.5 text-sm rounded-xl w-full outline-none focus:border border-blue-700" 
            placeholder="Search"    
        />
    </div>
  )
}
export default InputSearch;
