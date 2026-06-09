import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { UserContext } from '../context/UserContext';

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isFormInvalid = email.trim() === '' || password.trim() === '';

  const handleLogin = (e) => {
    e.preventDefault();
    if (isFormInvalid) return;
    setUser({
      fullName: "Jakkula Ajay",
      email: email,
      phoneNumber: "",
      companyName: "",
      isAgency: "No"
    });

   
    navigate('/account-settings');
  };

  return (
    <div className="h-full flex flex-col p-5 bg-[#F7F8FA]">
     
      <div className="mt-8 mb-8">
        <h1 className="text-[28px] font-bold text-[#1D2226] tracking-tight mb-2 leading-tight">
          Signin to your <br /> PopX account
        </h1>
        <p className="text-sm font-medium text-[#6A6A6A] leading-relaxed max-w-[260px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

      <form onSubmit={handleLogin} className="flex-1 flex flex-col justify-between">
 
        <div className="space-y-1">
          <InputField
            label="Email Address"
            placeholder="Enter email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <InputField
            label="Password"
            placeholder="Enter password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <Button 
            type="submit"
            disabled={isFormInvalid}
            variant="primary"
          >
            Login
          </Button>
        </div>

      </form>
    </div>
  );
}