import NewReplyForm from '@/components/app/panel/fbAutoReply/newReply/NewReplyForm';
import { panelRoutes, ROUTES } from '@/utils/routes';
import Link from 'next/link';
import React from 'react'

export default function Index({ params }: { params: { pageid:string, id: number } }) {
    return (
    <div>
        <nav className="text-sm text-gray-500 flex items-center">
            <Link href={panelRoutes(params.pageid).fbAutoReply} className="hover:underline">Auto reply</Link>
            <i className="ri-arrow-right-s-line"></i> 
            <span className="text-gray-700">new</span>
        </nav>  
        <NewReplyForm />
    </div>
)
}
