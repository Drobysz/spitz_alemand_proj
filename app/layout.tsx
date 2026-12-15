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
  Footer
} from "./layout_sections";

export const metadata = SEO.root();

export default function RootLayout({ 
  children 
}: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body
        className="bg-gray-200 px-3"
      >
        <GlobalContextProvider>
          <SmoothScrollContextProvider>
            <div>
              <Header />
              <div className="min-h-screen">
                {children}
              </div>
              <Footer />
              <LayoutOverlays />
            </div>
          </SmoothScrollContextProvider>
        </GlobalContextProvider>
      </body>
    </html>
  );
}
