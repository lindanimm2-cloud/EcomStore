import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Fraunces, Outfit } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import { AuthProvider } from "@/lib/auth-context";
import { NotificationsProvider } from "@/lib/notifications-context";
import { DEMO_ACCESS_COOKIE, DEMO_ACCESS_TOKEN } from "@/lib/demo-access";
import { DemoAccessGate } from "@/components/demo-access-gate";
import { StoreSwitchModal } from "@/components/store-switch";
import { ReportIssueButton } from "@/components/report-issue";
import { FloatingHelpButtons } from "@/components/floating-help";
import { GlobalCartBar } from "@/components/global-cart-bar";
import { MobileStoreNav } from "@/components/mobile-store-nav";
import { GlobalDepartmentDrawer } from "@/components/global-department-drawer";
import { MiniCartDrawer } from "@/components/mini-cart-drawer";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Aheers Group Super App",
  description: "One app. All Aheers stores. Infinity Rewards, shopping, delivery & account management.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const hasDemoAccess = cookieStore.get(DEMO_ACCESS_COOKIE)?.value === DEMO_ACCESS_TOKEN;

  return (
    <html lang="en">
      <body className={`${outfit.variable} ${fraunces.variable} font-sans`}>
        {hasDemoAccess ? (
          <AuthProvider>
            <NotificationsProvider>
              <CartProvider>
                {children}
                <GlobalCartBar />
                <MobileStoreNav />
                <GlobalDepartmentDrawer />
                <MiniCartDrawer />
                <StoreSwitchModal />
                <ReportIssueButton />
                <FloatingHelpButtons />
              </CartProvider>
            </NotificationsProvider>
          </AuthProvider>
        ) : (
          <DemoAccessGate />
        )}
      </body>
    </html>
  );
}
