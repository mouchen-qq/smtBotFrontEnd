// "use client";
// import { createContext, useContext, useEffect, useState } from 'react';
// import { SettingItem } from '@/utils/types';
// import { useSettingQuery } from '@/data/getSetting';

// interface SettingContextType {
//   //refetch: () => void;
//   settingData : SettingItem| null;
// }

// export const SettingContext = createContext<SettingContextType | null>(null);

// interface SettingProviderProps {
//   children: React.ReactNode;
// } 

// export default function SettingProvider({ children }: SettingProviderProps) {

//   const { data, isPending } = useSettingQuery();

//   const [settingData, setSettingData] = useState<SettingItem | null>(null);

  
//   useEffect(() => {
//     if (data) {
//       setSettingData(data);
//     }
//   }, [data]);

//   return (
//     <SettingContext.Provider value={{ settingData }}>
//       {children}
//     </SettingContext.Provider>
//   );
// }

// export function useSettings() {
//   const context = useContext(SettingContext);
//   if (!context) {
//     throw new Error("useSettings must be used within a SettingProvider");
//   }
//   return context;
// }