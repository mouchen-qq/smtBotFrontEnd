import React from 'react'
import ReactQueryProvider from './ReactQueryProvider'
import IntlProvider from './IntlProvider'
import ProfileProvider from './ProfileProvider'

export default function Providers({children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProvider>
        <IntlProvider>
            <ProfileProvider>
              {children}
            </ProfileProvider>
        </IntlProvider>
      </ReactQueryProvider>
  )
}
