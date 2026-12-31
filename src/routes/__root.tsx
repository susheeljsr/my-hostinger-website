import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { SiteFrame } from "@/components/site";
import appCss from "../styles.css?url";

const APP_NAME = "Susheel Kumar · Senior HR Professional";
const DESCRIPTION =
  "Susheel Kumar is an Independent Director Aspirant and an expert Employee Relations and Industrial Relations Professional based in East India. Senior HR Leader and consultant, registered with the IICA Independent Directors Databank and qualified in its proficiency test — not a board appointment. Pursuing Future CHRO at XLRI, with roots in Jamshedpur. Recognised as a Global HR Icon.";
const KEYWORDS =
  "global hr icon, industrial relations professional, East India hr, employee relations expert, independent director aspirant, board governance, labour governance, qualified independent director, independent director, consultant, Jamshedpur, future chro, XLRI, Susheel Kumar HR, Talcher Fertilizers, Tata Steel HR";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: KEYWORDS },
      { name: "theme-color", content: "#0b1f3a" },
      { name: "author", content: "Susheel Kumar" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Outfit:wght@300;400;500;600&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <SiteFrame>
            <Outlet />
          </SiteFrame>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
