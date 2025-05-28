import AccountList from '@/components/app/accounts/accountList/AccountList'
import Navbar from '@/layouts/panel/Navbar'
import React from 'react'

export default function Index() {
  return (
    <div className="min-h-screen">
        <Navbar />
        <AccountList />
    </div>
  )
}
