import React from 'react'
import { getMessages } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';

export default async function IntlProvider(props : any) {

    const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
        {props.children}
    </NextIntlClientProvider>
  )
}
