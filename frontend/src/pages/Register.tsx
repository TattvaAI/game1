import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(true);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || !password || !inviteCode) {
      alert('Please fill in the required section');
      return;
    }
    if (!agree) {
      alert('Please agree to privacy policy');
      return;
    }
    navigate('/wingo');
  };

  return (
    <div className="min-h-screen bg-[#9195a3] font-sans flex flex-col items-center">
      <div className="w-full max-w-[480px] bg-[#fbfcfd] min-h-screen relative flex flex-col shadow-xl">
        
        {/* Navbar */}
        <div 
          className="w-full h-[50px] flex items-center justify-between px-4 sticky top-0 text-white z-10 shadow-sm"
          style={{ backgroundImage: 'linear-gradient(90deg,#cd0103,#f64841)' }}
        >
          <div className="w-8 flex items-center justify-center cursor-pointer" onClick={() => navigate('/login')}>
            <img src="/images/back.c3244ab0.png" className="w-5 h-5 object-contain" alt="back" />
          </div>
          <div className="flex-1 text-center text-[18px]">SignUp</div>
          <div className="w-8"></div>
        </div>

        {/* Form Box */}
        <div className="bg-white rounded-t-[25px] w-full p-8 pt-4 flex-1 mt-4">
          
          <form onSubmit={handleRegister} className="mt-4">
            
            {/* Phone Input */}
            <div className="mb-6">
              <div className="flex items-center mb-2">
                <img src="/images/phone.png" className="w-[15px] h-[22px] mr-2" alt="phone icon" />
                <span className="text-[#333] text-[14px] mt-1">Phone Number</span>
              </div>
              <div className="relative h-[40px] flex items-center border-[2px] border-[#faa09d] rounded-[8px] pl-[60px] bg-white">
                <div className="absolute left-3 text-[#f4453f] text-[15px]">+91</div>
                <input 
                  type="tel" 
                  maxLength={10}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder="Please Enter The Phone number"
                  className="w-full h-full border-none outline-none text-[15px] bg-transparent"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="mb-6">
              <div className="flex items-center mb-2">
                <img src="/images/password.png" className="w-[18px] h-[20px] mr-2" alt="password icon" />
                <span className="text-[#333] text-[14px] mt-1">Set Password</span>
              </div>
              <div className="relative h-[40px] flex items-center border-[2px] border-[#faa09d] rounded-[8px] pl-3 pr-10 bg-white">
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value.replace(/[^\w\.\/]/ig, ''))}
                  placeholder="Please Enter The Password"
                  className="w-full h-full border-none outline-none text-[15px] bg-transparent"
                />
                <div 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 cursor-pointer text-gray-500"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                  )}
                </div>
              </div>
            </div>

            {/* Invite Code Input */}
            <div className="mb-6">
              <div className="flex items-center mb-2">
                <img src="/images/download.png" className="w-[18px] h-[20px] mr-2" alt="invite icon" />
                <span className="text-[#333] text-[14px] mt-1">Invite Code</span>
              </div>
              <div className="relative h-[40px] flex items-center border-[2px] border-[#faa09d] rounded-[8px] pl-3 bg-white">
                <input 
                  type="text" 
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  placeholder="Please Enter The Invitation code"
                  className="w-full h-full border-none outline-none text-[15px] bg-transparent"
                />
              </div>
            </div>

            {/* Agree Checkbox */}
            <div className="flex items-center gap-2 mb-8 cursor-pointer mt-4" onClick={() => setAgree(!agree)}>
              <div className={`w-5 h-5 rounded-[4px] flex items-center justify-center border ${agree ? 'bg-[#f4453e] border-[#f4453e]' : 'border-gray-300'}`}>
                {agree && <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>}
              </div>
              <div className="flex items-center text-[15px]">
                <span className="text-[#333] mr-2">I agree</span>
                <span className="text-[#f4453e]">Privacy policy</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col items-center w-full mt-8 gap-4">
              <button 
                type="submit"
                className="w-full h-[45px] rounded-full text-white font-bold text-[16px]"
                style={{ background: '#e51919', borderColor: '#e51919' }}
              >
                Register
              </button>
              
              <button 
                type="button"
                onClick={() => navigate('/login')}
                className="w-full h-[45px] rounded-full font-bold text-[16px] bg-white border border-[#e51919]"
                style={{ color: '#e51919' }}
              >
                Login
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
