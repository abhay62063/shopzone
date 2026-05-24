import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { HomePage } from './components/HomePage';
import { AuthModal } from './components/AuthModal';
import { ProductDetails } from './components/ProductDetails';
import { UserProfile } from './components/UserProfile';

type Page = 'home' | 'product' | 'profile';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const navigateToProduct = (id: number) => {
    setSelectedProductId(id);
    setCurrentPage('product');
  };

  const navigateToHome = () => {
    setCurrentPage('home');
    setSelectedProductId(null);
  };

  const navigateToProfile = () => {
    setCurrentPage('profile');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Theme Toggle - Fixed Position */}
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110"
        aria-label="Toggle theme"
      >
        {isDarkMode ? (
          <Sun className="w-6 h-6" />
        ) : (
          <Moon className="w-6 h-6" />
        )}
      </button>

      {/* Page Routing */}
      {currentPage === 'home' && (
        <HomePage
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onNavigateToProduct={navigateToProduct}
          onNavigateToProfile={navigateToProfile}
        />
      )}

      {currentPage === 'product' && selectedProductId && (
        <ProductDetails
          productId={selectedProductId}
          onBack={navigateToHome}
        />
      )}

      {currentPage === 'profile' && (
        <UserProfile onBack={navigateToHome} />
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </div>
  );
}