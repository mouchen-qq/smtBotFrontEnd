"use client";
import MainLoader from "@/components/ui/MainLoader";
import { useAccountQuery } from "@/data/accounts/GetAccount";
import { useRouter } from "@/i18n/routing";
import { ROUTES } from "@/utils/routes";
import { AccountItem } from "@/utils/types";
import React, { createContext, useContext, ReactNode, useState, useEffect } from "react";

interface PanelContextType {
  accountData: AccountItem | null;
}

const PanelContext = createContext<PanelContextType | undefined>(undefined);

export const PanelProvider = ({ children, pageid }: { children: ReactNode, pageid: string }) => {
  const { data, isPending, error } = useAccountQuery(pageid);

  const [accountData, setAccountData] = useState<AccountItem | null>(null);
  
  const router = useRouter();

  useEffect(() => {
    if (data) {
      setAccountData(data.data);
    }
  }, [data]);

  useEffect(() => {
    if (error) {
      router.push(ROUTES.ACCOUNTS);
    }
  }, [error, router]);
  
  if (error) {
    return null;
  }

  if (isPending) {
    return <MainLoader />;
  }

  if (!accountData) {
    return null;
  }

  return (
    <PanelContext.Provider value={{accountData}}>
      {children}
    </PanelContext.Provider>
  );
};

export const usePanelContext = () => {
  const context = useContext(PanelContext);
  if (!context) {
    throw new Error("usePanelContext must be used within a PanelProvider");
  }
  return context;
};
