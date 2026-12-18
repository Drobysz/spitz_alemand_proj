import {
    Hero,
    IntroductionParagrah,
    CardStack,
    Trophies,
    Comments,
    PuppiesLead,
    FAQ,
    Contact,
} from "./_sections";

export const HomeView = ()=> {
    return (
        <div>
            <Hero />
            <IntroductionParagrah />
            <CardStack />
            <Trophies 
                className="pt-30 pb-10 max-[550px]:py-10" 
            />
            <Comments />
            <PuppiesLead />
            <FAQ />
            <Contact 
                className="pt-20 pb-2" 
            />
        </div>
    )
}
