import { Outlet } from 'react-router-dom';
import { Footer } from '@/components/Footer/Footer';
import { Header } from '@/components/Header/Header';
import { Toaster } from '@/components/Toaster/Toaster';
import { useMe } from '@/hooks/queries/useUserQueries';
import { BottomNav } from '@/components/BottomNav/BottomNav';
import { AiTryOnModal } from '@/components/AiTryOn/AiTryOnModal';
import { ScrollToTop } from '@/components/ScrollToTop/ScrollToTop';
import { SupportChat } from '@/components/SupportChat/SupportChat';

export const Layout = () => {
  useMe();

  return (
    <div className="flex min-h-dvh flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] has-[.mobileActionBar]:max-md:pb-[calc(8.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <SupportChat />
      <AiTryOnModal />
      <Toaster />
    </div>
  );
};
