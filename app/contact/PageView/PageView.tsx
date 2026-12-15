import { Contact } from "@/components/sections/Contact/Contact";
import { Trophies } from "@/components/sections/Trophies/Trophies";
import { 
    BreederProfile,
    ContactInfo,
} from "./_sections";

export const ContactView = ()=> {
    return (
        <div>
            <BreederProfile />
            <ContactInfo 
                className="pt-5"
            />
            <Trophies 
                className="pt-5" 
            />
            <Contact 
                className="py-2"
            />
        </div>
    )
}
