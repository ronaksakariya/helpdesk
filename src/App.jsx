import { useTicketContext } from './context/TicketContext';
import { TopBar } from './components/TopBar';
import { IconNav } from './components/IconNav';
import { Sidebar } from './components/Sidebar';
import { TicketList } from './components/TicketList';
import { TicketThread } from './components/TicketThread';
import { TicketDetailPanel } from './components/TicketDetailPanel';
import { AddToKBFlyout } from './components/AddToKBFlyout';

function App() {
  const {
    isMobileThreadOpen,
    setIsSidebarOpen
  } = useTicketContext();

  return (
    <div className="flex flex-col h-dvh overflow-hidden bg-white text-slate-900 font-sans antialiased">
      <TopBar onMenuClick={() => setIsSidebarOpen(true)} />
      <div className="flex flex-1 overflow-hidden relative">
        <IconNav />
        <Sidebar className="hidden xl:flex" />
        

        <div className={`flex flex-col h-full shrink-0 w-full md:w-[300px] ${isMobileThreadOpen ? 'hidden md:flex' : 'flex'}`}>
          <TicketList />
        </div>


        <div className={`flex flex-col flex-1 min-w-0 w-full ${!isMobileThreadOpen ? 'hidden md:flex' : 'flex'}`}>
          <TicketThread />
        </div>
        

        <div className="hidden xl:flex relative isolate shrink-0">
          <TicketDetailPanel />
        </div>


        <KBFlyoutOverlay />
        <DetailPanelOverlay />
        <SidebarOverlay />
      </div>
    </div>
  );
}



function KBFlyoutOverlay() {
  const { isKBFlyoutOpen, setIsKBFlyoutOpen } = useTicketContext();
  
  return (
    <>
      <div 
        className={`absolute flex flex-col top-auto bottom-0 w-full h-[85vh] z-70 bg-white rounded-t-2xl shadow-[0_-8px_30px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-in-out xl:top-0 xl:bottom-auto xl:right-0 xl:h-full xl:w-[300px] xl:rounded-none xl:shadow-[-8px_0_30px_rgba(0,0,0,0.12)] ${isKBFlyoutOpen ? 'translate-y-0 xl:translate-x-0' : 'translate-y-full xl:translate-y-0 xl:translate-x-[110%]'}`}
      >
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mt-3 mb-1 shrink-0 xl:hidden" />
        <div className="flex-1 overflow-hidden flex flex-col h-full relative bg-white">
          <AddToKBFlyout onBack={() => setIsKBFlyoutOpen(false)} />
        </div>
      </div>
      {isKBFlyoutOpen && (
        <div className="absolute inset-0 bg-slate-900/40 z-60 xl:hidden transition-opacity duration-300" onClick={() => setIsKBFlyoutOpen(false)} />
      )}
    </>
  );
}

function DetailPanelOverlay() {
  const { isDetailPanelOpen, setIsDetailPanelOpen } = useTicketContext();
  
  return (
    <>
      <div 
        className={`absolute flex flex-col top-auto bottom-0 w-full h-[85vh] z-60 bg-white rounded-t-2xl shadow-[0_-8px_30px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-in-out md:top-0 md:bottom-auto md:right-0 md:h-full md:w-[300px] md:rounded-none md:shadow-[-8px_0_30px_rgba(0,0,0,0.12)] xl:hidden ${isDetailPanelOpen ? 'translate-y-0 md:translate-x-0' : 'translate-y-full md:translate-y-0 md:translate-x-full'}`}
      >
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mt-3 mb-1 shrink-0 md:hidden" />
        <div className="flex-1 overflow-hidden flex flex-col">
          <TicketDetailPanel />
        </div>
      </div>
      {isDetailPanelOpen && (
        <div className="absolute inset-0 bg-slate-900/40 z-40 xl:hidden transition-opacity duration-300" onClick={() => setIsDetailPanelOpen(false)} />
      )}
    </>
  );
}

function SidebarOverlay() {
  const { isSidebarOpen, setIsSidebarOpen } = useTicketContext();

  return (
    <>
      <div className={`absolute inset-y-0 left-0 z-70 transform transition-transform duration-300 xl:hidden shadow-2xl ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar className="h-full" />
      </div>
      {isSidebarOpen && (
        <div className="absolute inset-0 bg-slate-900/40 z-60 xl:hidden transition-opacity duration-300" onClick={() => setIsSidebarOpen(false)} />
      )}
    </>
  );
}

export default App;
