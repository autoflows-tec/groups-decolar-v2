import { ReactNode } from 'react';
import { useAuthContext } from '@/contexts/AuthContext';
import Auth from '@/components/Auth';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated, loading } = useAuthContext();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-decolar-dark-bg">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-poppins font-bold text-decolar-dark dark:text-white animate-pulse">
              Decolar Marketing
            </h1>
            <div className="flex items-center justify-center space-x-2 text-decolar-dark dark:text-white">
              <Loader2 className="h-5 w-5 animate-spin text-decolar-primary" />
              <span className="font-inter font-medium">Carregando...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Auth />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;