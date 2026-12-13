import { Dispatch, SetStateAction } from "react";
import { AppNotification } from "../../types/Notifications";

export interface GlobalContextProps {
    notification: AppNotification;

    setNotification: Dispatch<SetStateAction<AppNotification>>;
}
