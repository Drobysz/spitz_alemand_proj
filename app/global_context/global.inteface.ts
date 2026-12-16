import { Dispatch, SetStateAction } from "react";
import { AppNotification } from "../../types/Notifications";

export interface GlobalContextProps {
    notification: AppNotification;
    isMenuWindowOpen: boolean;

    setNotification: Dispatch<SetStateAction<AppNotification>>;
    setIsMenuOpen: Dispatch<SetStateAction<boolean>>;
}
