import { Contact } from "@/components/sections/Contact/Contact";
import { Trophies } from "@/components/sections/Trophies/Trophies";
import { 
    BreederProfile,
    ContactInfo,
} from "./_sections";

export const ContactView = ()=> {
    return (
        <div>
            <h1 className="sr-only">Contacter l’élevage De la Fortune de Magie</h1>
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
