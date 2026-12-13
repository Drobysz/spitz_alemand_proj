"use client";

import { createContext, ReactNode, useMemo, useState } from "react";
import { GlobalContextProps } from "./global.inteface";
import { AppNotification } from "@/types/Notifications";

const noneNotification: AppNotification = { 
    status: "none", 
    text: "" 
};

export const GlobalContext = createContext<GlobalContextProps>({
    notification: noneNotification,
    setNotification: () => {},
});


export const GlobalContextProvider = ({
    children
}: {
    children: ReactNode
})=> {
    const [notification, setNotification] 
        = useState<AppNotification>(noneNotification);

    const value = useMemo(()=> {
        return { 
            notification,
            setNotification
        }
    }, [notification, setNotification]);

    return (
        <GlobalContext.Provider
            value={value}
        >
            {children}
        </GlobalContext.Provider>
    )
}
