import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-[480px] mx-auto relative shadow-xl overflow-hidden">
      <header className="bg-surface px-4 py-3 flex items-center shadow-sm sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="text-foreground">
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-foreground mr-6">Register</h1>
      </header>

      <div className="flex flex-col items-center justify-center flex-1 p-6 text-center">
        <h2 className="text-2xl font-bold mb-2">Create Account</h2>
        <p className="text-muted mb-8">This page is a placeholder for registration.</p>
        <button 
          onClick={() => navigate('/login')}
          className="w-full bg-surface border border-primary text-primary font-bold py-3.5 rounded-xl"
        >
          Go back to Login
        </button>
      </div>
    </div>
  );
};

export default Register;
