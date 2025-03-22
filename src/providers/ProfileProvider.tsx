"use client";
import { AUTH_TOKEN } from '@/utils/constants';
import { createContext, useContext, useEffect, useState } from 'react';
import Cookies from "js-cookie";
import { UserItem } from '@/utils/types';
import { useMeQuery } from '@/data/users/getUser';

interface ProfileContextType {
  refetch: () => void;
  profileData : UserItem| null;
}

export const ProfileContext = createContext<ProfileContextType | null>(null);

interface ProfileProviderProps {
  children: React.ReactNode;
}

export default function ProfileProvider({ children }: ProfileProviderProps) {

  const auth_token = Cookies.get(AUTH_TOKEN);
  const { data, isPending, refetch } = useMeQuery(auth_token);

  const [profileData, setProfileData] = useState<UserItem | null>(null);

  useEffect(() => {
    if (data) {
      setProfileData(data);
    }
  }, [data]);

  return (
    <ProfileContext.Provider value={{ profileData, refetch }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error("useProfile must be used within a ProfileProvider");
  }
  return context;
}