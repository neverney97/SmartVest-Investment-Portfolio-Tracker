import { useEffect, useState }  from "react";
import { PlusCircle, RefreshCw, Loader2 } from 'lucide-react';
import { signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { auth } from "./config/firebase";
import { seedDatabase } from './utils/dsa/seedData';
import { useStore } from './store/useStore';
import SideBar from "./components/sideBar";
import SnapShotCard from "./components/snapShotCard";
import { useAssets } from "./hooks/useAssets";
import AssetFormModal from "./components/assetFormModal";
import AssetTable from "./components/assetTable";

function App() {
  useAssets(); // Custom hook to manage assets subscription

  // Access Zustand store state
  const { assets, portfolioTree, topGainers, topLosers, isLoading } = useStore();

  const [isAuthReady, setIsAuthReady] = useState(false); // State to track auth readiness
  const [isModalOpen, setIsModalOpen] = useState(false); // State for modal visibility
  const [assetToEdit, setAssetToEdit] = useState(null); // State for asset being edited

  // Handle Auth (Custom Token / Anonymous) and Set Auth Ready State
  useEffect(() => {
    const authenticate = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
          console.log("Signed in with custom token.");
        } else {
          await signInAnonymously(auth);
          console.log("Signed in anonymously.")
        }
      } catch (error) {
        console.error("Authentication error:", error);
      } finally {
        setIsAuthReady(true);
      }
    };
    authenticate();

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log("Auth state changed. User ID:", user.id);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleOpenCreate = () => {
    setAssetToEdit({});
    setIsModalOpen(true);
  };

  const handleOpenEdit = (asset) => {
    setAssetToEdit({});
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setAssetToEdit(null);
  };

  if(!isAuthReady) {
    return (
      <div>
        <Loader2 className='animate-spin mr-2' size={24} /> Initializing SmartVest...
      </div>
    );
  }

  return (
    <div className="bg-gray-950 h-auto w-screen flex overflow-hidden font-sans">

      <SideBar portfolioTree={portfolioTree} isLoading={isLoading} />

      <main className="flex-1 flex flex-col min-w-0 bg-gray-950">
        <header className="h-16 border-b border-gray-800 flex items-center justify-between px-8 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10">
          <h1 className="text-xl font-hold text-white">
            Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <button className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800">
              <RefreshCw size={20} />
            </button>
            <button
            onClick={handleOpenCreate}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors shadow-lg shadow-emerald-900/20">
              <PlusCircle size={16} className="mr-2 inline-block" /> Add New Asset
            </button>
          </div>
        </header>

        <div>
          {isLoading && (
            <div className="bg-yellow-900/20 border border-yellow-800 text-yellow-300 p-3 rounded-lg flex items-center gap-3 mb-6">
              <Loader2 className='animate-spin' size={18} />
              Data is loading from Firestore. Building Heaps and Tree structures...
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <SnapShotCard title="Top 5 Gainers" assets={topGainers} isGainers={true} />
            <SnapShotCard title="Top 5 Losers" assets={topLosers} isGainers={false} />
          </div>

          <div>
            <h2>
              Full Asset List ({assets.length})
            </h2>
            <AssetTable assets={assets} onEdit={handleOpenEdit} />
          </div>
        </div>
      </main>
      {isModalOpen && (
        <AssetFormModal asset={assetToEdit} onClose={handleCloseModal} />
      )}

    </div>
  );

}

export default App;