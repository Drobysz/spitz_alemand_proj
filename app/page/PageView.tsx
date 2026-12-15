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
            {/* <BreederProfil /> */}
            <Comments />
            <PuppiesLead />
            <Trophies 
                className="pt-30" 
            />
            <FAQ />
            <Contact 
                className="pt-20 pb-2" 
            />
        </div>
    )
}
