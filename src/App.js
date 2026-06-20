import { Routes, Route ,Navigate  } from 'react-router-dom';
import { useEffect } from 'react';
import ChatPage from './pages/ChatPage';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import WelcomePage from './pages/WelcomePage';
import AdminPage from './pages/AdminPage';
import useAuthStore from './stores/useAuthStore';
import ChatBackground from './components/ChatBackground';
import PageLoader from './components/PageLoader';
import ErrorModal from './components/ErrorModal';
import SuccessToast from './components/SuccessToast';

function App() {
  const {User , isCheckingAuth, checkAuth} = useAuthStore();
  useEffect(() => {
    checkAuth();
    return () => {      // Cleanup if needed when component unmounts
    };
  }, [checkAuth]);

  if (isCheckingAuth) {
    return <PageLoader />;
  }
  return (
    <div className="min-h-screen bg-slate-900 relative flex items-center justify-center overflow-hidden p-4">
      {/* Global Modals and Toasts */}
      <SuccessToast />
      <ErrorModal />

      <div className="absolute inset-0 bg-gradient-to-r from-slate-800 to-slate-950" />
      <ChatBackground />
      <div className="absolute top-0 left-4 size-96 bg-cyan-800 opacity-20 blur-[100px]" />
      <div className="absolute bottom-0 right-4 size-96  opacity-20 blur-[100px]"  />
      <Routes>
        <Route path="/" element={User ? <ChatPage /> :  <WelcomePage />  } />
        <Route path="/welcome" element={!User ? <WelcomePage /> : <Navigate to={"/"} /> } />
        <Route path="/chat" element={<Navigate to="/" />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/login" element={!User ? <LoginPage /> : <Navigate to={"/"} /> } />
        <Route path="/signup" element={!User ? <SignupPage /> : <Navigate to={"/"} /> } />
      </Routes>
    </div>
  );
}

export default App;
