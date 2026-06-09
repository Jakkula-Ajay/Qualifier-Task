import React, { useState } from 'react';
function Button({ children, onClick, type = "button", variant = "primary", disabled = false, className = "" }) {
  const baseStyles = "w-full py-3.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 text-center block focus:outline-none";
  const variants = {
    primary: "bg-[#6C34FE] text-white hover:bg-[#5b2be0] active:scale-[0.99]",
    secondary: "bg-[#CBC0FF] text-[#1D2226] hover:bg-[#b9adfa] active:scale-[0.99]",
    disabled: "bg-[#CBCBCB] text-white cursor-not-allowed"
  };
  const selectedVariant = disabled ? variants.disabled : variants[variant];

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${baseStyles} ${selectedVariant} ${className}`}>
      {children}
    </button>
  );
}

function InputField({ label, placeholder, type = "text", ...props }) {
  return (
    <div className="relative w-full mb-5">
      <label className="absolute left-3 -top-2.5 bg-[#F7F8FA] px-1 text-xs font-semibold text-[#7A44FF] z-10">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7A44FF] bg-transparent text-gray-800 relative z-0"
        {...props}
      />
    </div>
  );
}

function MobileWrapper({ children }) {
  return (
    <div className="min-h-screen w-full bg-[#ECEFF1] flex items-center justify-center p-4 antialiased font-sans">
      <div className="w-full max-w-[420px] h-[840px] bg-[#F7F8FA] rounded-[36px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] border-[10px] border-[#1A1A1A] overflow-hidden relative flex flex-col">
        <div className="absolute top-0 inset-x-0 h-6 bg-transparent flex justify-center items-center z-50 pointer-events-none">
          <div className="w-32 h-4 bg-[#1A1A1A] rounded-b-xl"></div>
        </div>
        
        <div className="flex-1 h-full overflow-y-auto overflow-x-hidden pt-6 scrollbar-none">
          {children}
        </div>
     
        <div className="h-4 w-full bg-transparent flex justify-center items-center pb-1 pointer-events-none">
          <div className="w-28 h-1 bg-gray-400 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
export default function App() {
  const [screen, setScreen] = useState('landing');
  const [user, setUser] = useState({
    fullName: "Jakkula Ajay",
    email: "jakkulaajay199@gmail.com",
    phoneNumber: "",
    companyName: "",
    isAgency: "No"
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: value }));
  };

  return (
    <MobileWrapper>
  
      {screen === 'landing' && (
        <div className="h-full flex flex-col justify-end p-5 bg-[#F7F8FA] relative overflow-hidden">

          <div className="absolute top-10 left-6 w-5 h-5 bg-[#FDBA13] rounded-full opacity-90" />
          <div className="absolute top-24 left-16 w-7 h-7 bg-[#FDBA13] rounded-full opacity-90" />
          <div className="absolute top-32 left-28 w-4 h-4 bg-[#FDBA13] rounded-full opacity-90" />
          <div className="absolute top-44 left-36 w-6 h-6 bg-[#FDBA13] rounded-full opacity-90" />
          <div className="absolute top-16 right-8 w-6 h-6 bg-[#FDBA13] rounded-full opacity-90" />
          
          <div className="flex-1 flex flex-col justify-center mb-10 z-10">
            <h1 className="text-[28px] font-bold text-[#1D2226] tracking-tight mb-2 leading-tight">
              Welcome to PopX
            </h1>
            <p className="text-sm font-medium text-[#6A6A6A] leading-relaxed max-w-[280px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            </p>
          </div>

          <div className="space-y-3 mb-6 z-10">
            <Button variant="primary" onClick={() => setScreen('signup')}>
              Create Account
            </Button>
            <Button variant="secondary" onClick={() => setScreen('login')}>
              Already Registered? Login
            </Button>
          </div>
        </div>
      )}

      {screen === 'login' && (
      <div className="h-full flex flex-col p-5 bg-[#F7F8FA] justify-between">

        <button
          onClick={() => setScreen('landing')}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md text-xl font-bold mb-4"
        >
          ←
        </button>
          <div>
            <div className="mt-8 mb-8">
              <h1 className="text-[28px] font-bold text-[#1D2226] tracking-tight mb-2 leading-tight">
                Signin to your <br /> PopX account
              </h1>
              <p className="text-sm font-medium text-[#6A6A6A] leading-relaxed max-w-[260px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              </p>
            </div>

            <div className="space-y-1">
              <InputField 
                label="Email Address" 
                placeholder="Enter email address" 
                type="email" 
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
              />
              <InputField 
                label="Password" 
                placeholder="Enter password" 
                type="password" 
                defaultValue="password123"
              />
            </div>
          </div>

          <div className="mb-6">
            <Button variant="primary" onClick={() => setScreen('profile')}>
              Login
            </Button>
          </div>
        </div>
      )}

      {screen === 'signup' && (
    <div className="h-full flex flex-col p-5 bg-[#F7F8FA]">

    <button
      onClick={() => setScreen('landing')}
      className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md text-xl font-bold mb-4"
    >
      ←
    </button>
          <div className="mt-4 mb-6">
            <h1 className="text-[26px] font-bold text-[#1D2226] tracking-tight mb-2 leading-tight max-w-[60%]">
              Create your PopX account
            </h1>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); setScreen('profile'); }} className="flex-1 flex flex-col justify-between">
            <div className="space-y-1">
              <InputField label="Full Name*" placeholder="Enter name" name="fullName" value={user.fullName} onChange={handleInputChange} required />
              <InputField label="Phone number*" placeholder="Enter phone" name="phoneNumber" value={user.phoneNumber} onChange={handleInputChange} required />
              <InputField label="Email address*" placeholder="Enter email" type="email" name="email" value={user.email} onChange={handleInputChange} required />
              <InputField label="Password*" placeholder="Enter password" type="password" required />
              <InputField label="Company name" placeholder="Enter company name" name="companyName" value={user.companyName} onChange={handleInputChange} />
              
              <div className="pt-2">
                <label className="block text-xs font-semibold text-[#1D2226] mb-2">
                  Are you an Agency?<span className="text-red-500">*</span>
                </label>
                <div className="flex gap-6">
                  {['Yes', 'No'].map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer text-sm font-medium text-[#1D2226]">
                      <input
                        type="radio"
                        name="isAgency"
                        value={option}
                        checked={user.isAgency === option}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-[#7A44FF] focus:ring-[#7A44FF] border-gray-300"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-4 mt-6">
              <Button type="submit" variant="primary">
                Create Account
              </Button>
            </div>
          </form>
        </div>
      )}

      {screen === 'profile' && (
        <div className="h-full flex flex-col bg-[#F7F8FA]">
         <div className="bg-white px-5 py-4 border-b border-gray-200 shadow-sm flex items-center gap-3">
     <button
       onClick={() => setScreen('landing')}
       className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-lg font-bold"
       >
       ←
      </button>

        <h2 className="text-lg font-bold text-[#1D2226]">
          Account Settings
        </h2>
        </div> 
          
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-start gap-4 mb-6">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" 
                    alt="Profile Avatar" 
                    className="w-16 h-16 rounded-full object-cover border border-gray-200"
                  />
                  <div className="absolute bottom-0 right-0 bg-[#7A44FF] p-1.5 rounded-full border border-white shadow-sm">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                </div>

                <div className="pt-1">
                  <h3 className="text-base font-bold text-[#1D2226] leading-tight">
                    {user.fullName || "Marry Doe"}
                  </h3>
                  <p className="text-xs text-[#1D2226]/70 mt-0.5">
                    {user.email || "Marry@Gmail.Com"}
                  </p>
                </div>
              </div>

              <p className="text-[13px] text-[#1D2226] leading-relaxed border-b border-dashed border-gray-300 pb-6">
                Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
              </p>
            </div>

            <Button variant="secondary" onClick={() => setScreen('landing')} className="mb-4">
              Logout / Reset Setup
            </Button>
          </div>
        </div>
      )}

    </MobileWrapper>
  );
}