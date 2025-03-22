"use client";
import ApiCore from "@/utils/api/apiCore";
import { API_ENDPOINTS } from "@/utils/api/endpoints";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

interface AccountQueryParams {
  search?:string;
}

/*-------- Accounts -----------*/
const GetAccounts = async (params : AccountQueryParams, pageParam: number) => {
  const {
    search = '',
  } = params || {};
  
    const fullUrl = `${API_ENDPOINTS.GET_ACCOUNTS_LIST}?search=${search}&page=${pageParam}`;

    const { data } = await ApiCore.request(fullUrl);
    return data;
}

const useAccountsListQuery = (params : AccountQueryParams) => {
  
  return useInfiniteQuery({
    queryKey: [API_ENDPOINTS.GET_ACCOUNTS_LIST, params],
    queryFn: ({ pageParam = 1 }) => GetAccounts(params, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.current_page < lastPage.last_page ? lastPage.current_page + 1 : undefined,
  })
}

const getAccount = async (tracking: string) => {
    const url = `${API_ENDPOINTS.GET_ACCOUNTS_LIST}/${tracking}`;
    const { data } = await ApiCore.request(url);
    return data;
}

const useAccountQuery = (tracking : string) => {
  return useQuery({
    queryKey: [API_ENDPOINTS.GET_ACCOUNTS_LIST],
    queryFn: () => getAccount(tracking),
    retry: false, 
    enabled: !!tracking,
    staleTime: 1000 * 60 * 30,
  })
}



export {useAccountsListQuery, useAccountQuery};