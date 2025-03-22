export interface LoginFormValues {
    email: string; 
    password: string; 
}

export interface RegisterFormValues {
    name: string; 
    email: string; 
    password: string; 
}

export interface UserItem {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    role?: string; 
    isActive?: number;
}

export interface AccountItem {
    id: number;
    title: string;
    tracking: string;
    type: string;
    page_id: number;
    page_name: string;
    status: string;
    created_at: string;
    image:string;
    isActive?: number;
}

export interface FbPagesListItem {
    id: number;
    name: string;
    image: string;
    connected: boolean;
}

export interface FbPostItem {
    id: number;
    message?: string;
    created_time: string;
    picture: string;
    full_picture: string;
    status_type: string;
}

export interface NewAutoReplyProps {
    name: string;
    post_replies: "all" | "specific";
    comment_replies: "all" | "specific";
    posts: string[],
    keywords: string[],
    replies: string[],
}

export type NotificationType = 'success' | 'info' | 'warning' | 'error';
