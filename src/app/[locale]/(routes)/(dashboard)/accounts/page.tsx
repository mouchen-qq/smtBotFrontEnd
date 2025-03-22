import AccountList from '@/components/app/accounts/accountList/AccountList'
import AddAccount from '@/components/app/accounts/addAccount/AddAccount'
import Navbar from '@/layouts/panel/Navbar'
import { MagnifyingGlassIcon} from '@heroicons/react/24/outline'
import React from 'react'

export default function Index() {
  return (
    <div className="min-h-screen">
            <Navbar />
            <div className="min-h-[calc(100vh-64px)] bg-zinc-100">
                <div className='container'>
                  <AccountList />
                </div>{/*  ------END CONTAINER------- */}
            </div>
        </div>
  )
}
