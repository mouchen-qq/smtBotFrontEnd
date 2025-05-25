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
    user_providers: UserProvider[]
}

export interface UserProvider {
    provider:string;
    provider_id:string;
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
    id: string;
    message?: string;
    created_time: string;
    picture: string;
    full_picture: string;
    status_type: string;
}

export interface FbAutoReplyItem {
    id: number;
    name: string;
    tracking: string;
    posts: string;
    comment_replies: string;
    active: boolean;
    created_at: string;
}

export interface NewAutoReplyProps {
    id?: number | undefined;
    account?: string | undefined;
    name: string;
    post_replies: "all" | "specific";
    comment_replies: "all" | "specific";
    like_comment:boolean;
    enable_replies:boolean;
    posts: string[],
    keywords: string[],
    replies: string[],
    delay_between_replies:DelayBetweenReplies,
    settings: NewAutoReplySettings,
}

export interface DelayBetweenReplies {
    enabled: boolean;
    value: number;
    selected: string;
}

export interface NewAutoReplySettings {
    enable_multi_reply_same_user: string;
    enable_reply_to_reply: string;
}

export type NotificationType = 'success' | 'info' | 'warning' | 'error';
