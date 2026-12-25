import { SEO } from "@/helpers/seo";
import "./globals.css";
import {
    SmoothScrollContextProvider
} from "./smooth_scroll_context/SmoothScroll";
import {
  GlobalContextProvider
} from "./global_context/global.context";
import {
  LayoutOverlays,
  Header,
  Footer,
  BlurWrapper
} from "./layout_sections";

export const metadata = SEO.root();

export default function RootLayout({ 
  children 
}: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body
        className="bg-gray-200 px-3 max-[450px]:px-2"
      >
        <GlobalContextProvider>
          <SmoothScrollContextProvider>
            <div 
              className="scroll_container"
              data-scroll-container
            >
              <Header />
              <BlurWrapper className="min-h-svh">
                {children}
              </BlurWrapper>
              <Footer />
              <LayoutOverlays />
            </div>
          </SmoothScrollContextProvider>
        </GlobalContextProvider>
      </body>
    </html>
  );
}
