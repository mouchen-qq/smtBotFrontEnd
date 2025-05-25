"use client";

import ApiCore from "@/utils/api/apiCore";
import { API_ENDPOINTS } from "@/utils/api/endpoints";
import { QueryClient, useInfiniteQuery, useQuery } from "@tanstack/react-query";

interface FbUserListParams {
  nextPage?:string;
  isModalOpen:boolean;
}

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


const getFbUserList = async (pageParam:string) => {

  const url = `${API_ENDPOINTS.USER_FACEBOOK_PAGES_LIST}?next=${pageParam}`;
  const { data } = await ApiCore.request(url);
  return data;
}


const useFbPageListQuery = (params : FbUserListParams) => {
  
  return useInfiniteQuery({
    queryKey: [API_ENDPOINTS.USER_FACEBOOK_PAGES_LIST],
    queryFn: ({ pageParam = '' }) => getFbUserList(pageParam),
    initialPageParam: '',
    getNextPageParam: (item) => item?.paging ? item.paging.after : undefined,//
    enabled: !!params.isModalOpen,
  })
}


export {useMeQuery, useFbPageListQuery};