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
    isMenuWindowOpen: false,

    setNotification: () => {},
    setIsMenuOpen: () => {},
});


export const GlobalContextProvider = ({
    children
}: {
    children: ReactNode
})=> {
    const [notification, setNotification] 
        = useState<AppNotification>(noneNotification);
    const [isMenuWindowOpen, setIsMenuOpen] = useState(false);

    const value = useMemo(()=> {
        return { 
            notification,
            isMenuWindowOpen,


            setNotification,
            setIsMenuOpen
        }
    }, [
        notification, isMenuWindowOpen, 
        setNotification, setIsMenuOpen
    ]);

    return (
        <GlobalContext.Provider
            value={value}
        >
            {children}
        </GlobalContext.Provider>
    )
}
