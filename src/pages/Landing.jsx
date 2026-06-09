import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="relative h-full flex flex-col justify-end p-5 bg-[#F7F8FA]">
      
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-5 left-5 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md text-xl font-bold text-[#1D2226]"
      >
        ←
      </button>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center mb-10">
        <h1 className="text-[28px] font-bold text-[#1D2226] tracking-tight mb-2 leading-tight">
          Welcome to PopX
        </h1>

        <p className="text-sm font-medium text-[#6A6A6A] leading-relaxed max-w-[280px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

      {/* Buttons */}
      <div className="space-y-3 mb-6">
        <Button
          variant="primary"
          onClick={() => navigate('/signup')}
        >
          Create Account
        </Button>

        <Button
          variant="secondary"
          onClick={() => navigate('/login')}
        >
          Already Registered? Login
        </Button>
      </div>

    </div>
  );
}