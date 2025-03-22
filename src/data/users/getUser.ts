"use client";

import ApiCore from "@/utils/api/apiCore";
import { API_ENDPOINTS } from "@/utils/api/endpoints";
import { useQuery } from "@tanstack/react-query";

const getUser = async () => {
    const url = API_ENDPOINTS.ME;
    const { data } = await ApiCore.request(url);
    return data;
}

const useMeQuery = (token : any) => {
  return useQuery({
    queryKey: [API_ENDPOINTS.ME],
    queryFn: getUser,
    enabled: !!token,
    staleTime: 1000 * 60 * 30,
  })
}


const getFbUserList = async () => {
  const url = API_ENDPOINTS.USER_FACEBOOK_PAGES_LIST;
  const { data } = await ApiCore.request(url);
  return data;
}

const useFbUserListQuery = (enabled: boolean) => {
  return useQuery({
    queryKey: [API_ENDPOINTS.USER_FACEBOOK_PAGES_LIST],
    queryFn: getFbUserList,
    enabled: !!enabled
  })
}

export {useMeQuery, useFbUserListQuery};