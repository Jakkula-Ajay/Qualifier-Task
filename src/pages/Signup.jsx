import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { UserContext } from '../context/UserContext';

export default function Signup() {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'No'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setUser({
      fullName: formData.fullName,
      email: formData.email,
      phoneNumber: formData.phone,
      companyName: formData.companyName,
      isAgency: formData.isAgency
    });
    navigate('/account-settings');
  };

  return (
    <div className="h-full flex flex-col p-5 bg-[#F7F8FA]">
      <div className="mt-4 mb-6">
        <h1 className="text-[26px] font-bold text-[#1D2226] tracking-tight mb-2 leading-tight max-w-[60%]">
          Create your PopX account
        </h1>
      </div>

      <form onSubmit={handleSignup} className="flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <InputField label="Full Name*" placeholder="Enter name" type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
          <InputField label="Phone number*" placeholder="Enter phone" type="text" name="phone" value={formData.phone} onChange={handleChange} required />
          <InputField label="Email address*" placeholder="Enter email" type="email" name="email" value={formData.email} onChange={handleChange} required />
          <InputField label="Password*" placeholder="Enter password" type="password" name="password" value={formData.password} onChange={handleChange} required />
          <InputField label="Company name" placeholder="Enter company name" type="text" name="companyName" value={formData.companyName} onChange={handleChange} />
          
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
                    checked={formData.isAgency === option}
                    onChange={handleChange}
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
  );
}