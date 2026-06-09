import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import Button from '../components/Button';

// Put your image inside src/assets/profile.jpeg
import profilePic from '../assets/profile.jpeg';

export default function AccountSettings() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const displayName = user.fullName || "Jakkula Ajay";
  const displayEmail = user.email || "jakkulaajay199@gmail.com";

  return (
    <div className="h-full flex flex-col bg-[#F7F8FA]">
      <div className="bg-white px-5 py-4 border-b border-gray-200 shadow-sm">
        <h2 className="text-lg font-bold text-[#1D2226]">
          Account Settings
        </h2>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start gap-4 mb-6">
            <div className="relative">
              <img
                src={profilePic}
                alt="Profile"
                className="w-16 h-16 rounded-full object-cover border border-gray-200"
              />

              <div className="absolute bottom-0 right-0 bg-[#7A44FF] p-1.5 rounded-full border border-white shadow-sm">
                <svg
                  className="w-3 h-3 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
            </div>

            <div className="pt-1">
              <h3 className="text-base font-bold text-[#1D2226] leading-tight">
                {displayName}
              </h3>

              <p className="text-xs text-[#1D2226]/70 mt-0.5">
                {displayEmail}
              </p>
            </div>
          </div>

          <p className="text-[13px] text-[#1D2226] leading-relaxed border-b border-dashed border-gray-300 pb-6">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
            Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
            Magna Aliquyam Erat, Sed Diam.
          </p>
        </div>

        <Button
          variant="secondary"
          onClick={() => navigate('/')}
          className="mb-4"
        >
          Logout / Back to Start
        </Button>
      </div>
    </div>
  );
}