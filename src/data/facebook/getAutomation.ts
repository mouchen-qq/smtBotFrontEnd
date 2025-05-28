"use client";
import ApiCore from "@/utils/api/apiCore";
import { API_ENDPOINTS } from "@/utils/api/endpoints";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

interface AutomationQueryParams {
  search?:string;
  account?:string;
  active?:string;
}

/*-------- Accounts -----------*/
const GetAutomations = async (params : AutomationQueryParams, pageParam: number) => {
    const {
        search = '',
        account = '',
        active = '',
    } = params || {};

    const fullUrl = `${API_ENDPOINTS.FB_AUTO_REPLY_LIST}/${account}/?search=${search}&active=${active}&page=${pageParam}`;

    const { data } = await ApiCore.request(fullUrl);
return data;
}

const useAutomationListQuery = (params : AutomationQueryParams) => {
  
  return useInfiniteQuery({
    queryKey: [API_ENDPOINTS.GET_ACCOUNTS_LIST, params],
    queryFn: ({ pageParam = 1 }) => GetAutomations(params, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.current_page < lastPage.last_page ? lastPage.current_page + 1 : undefined,
  })
}

const getAutomation = async (tracking:string, id: number) => {
    const url = `${API_ENDPOINTS.FB_AUTO_REPLY_LIST}/${tracking}/${id}`;
    const { data } = await ApiCore.request(url);
    return data;
}

const useAutomationQuery = (tracking:string, id : number) => {
  return useQuery({
    queryKey: [API_ENDPOINTS.FB_AUTO_REPLY_LIST],
    queryFn: () => getAutomation(tracking, id),
    retry: false, 
    enabled: !!id,
    staleTime: 0,
  })
}



export {useAutomationListQuery, useAutomationQuery};