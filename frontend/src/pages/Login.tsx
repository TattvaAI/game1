import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber && password) {
      navigate('/wingo');
    } else {
      alert('Please fill in the necessary part.');
    }
  };

  return (
    <div className="min-h-screen bg-[#9195a3] font-sans flex flex-col items-center">
      <div className="w-full max-w-[480px] bg-[#fbfcfd] min-h-screen relative flex flex-col shadow-xl">
        
        {/* Banner Section */}
        <div 
          className="relative w-full min-h-[240px] max-h-[250px] bg-no-repeat bg-cover bg-top"
          style={{ backgroundImage: "url('/images/login_banner.34f15f30.png')" }}
        >
          {/* Back Button */}
          <div 
            className="absolute top-4 left-4 w-10 h-10 border-2 border-white rounded-full flex items-center justify-center cursor-pointer"
            onClick={() => navigate(-1)}
          >
            <img src="/images/back.c3244ab0.png" className="w-6 h-6 object-contain" alt="back" />
          </div>
          
          {/* Logo */}
          <img 
            src="/images/espgame.png" 
            className="absolute right-10 top-1/2 -mt-12 w-[100px] h-[100px] object-contain" 
            alt="logo" 
          />
        </div>

        {/* Form Box */}
        <div className="bg-white rounded-t-[20px] -mt-5 relative z-10 px-8 pt-8 pb-12 flex-1">
          <div className="text-center text-[30px] text-[#670001] mb-6">login with phone</div>
          
          <form onSubmit={handleLogin} className="mt-4">
            
            {/* Phone Input */}
            <div className="mb-8">
              <div className="flex items-center mb-2">
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAM1BMVEUAAABIgP9Hf/9HgP9If/9If/9Hf/9GgP9Hf/9Kgf9GgP9Hgf9Kf/9Qhv9HgP9HgP9Hgf8yzScUAAAAEHRSTlMAmXO/YEBOf1Yej98wE6+P35gKawAAAHZJREFUSMft0EsOgCAMRdECyh91/6t1RDSN8OpITLjDpmfyaOiC1418oYes6mTRPxZFgQIDHgHPgEZATzDBBH8Cr7MLaGXAHCDzKTB1mU0G1HVVInBbXItAWms2jbKSCOwIRAYyAoFYrv/viLDg/7wQTaOYaeRObJUeiXwXMZUAAAAASUVORK5CYII=" 
                     className="w-[15px] h-[22px] mr-2" alt="phone icon" />
                <span className="text-[#959595] text-[14px]">Phone number</span>
              </div>
              <div className="relative h-[40px] flex items-center border-[2px] border-[#faa09d] rounded-[8px] pl-[60px] bg-white">
                <div className="absolute left-3 text-[#f4453f] text-[15px]">+91</div>
                <input 
                  type="tel" 
                  maxLength={10}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder="Please Enter the Phone Number"
                  className="w-full h-full border-none outline-none text-[15px] bg-transparent"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="mb-8">
              <div className="flex items-center mb-2">
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAARVBMVEUAAABIgP9Gf/9GgP9Hgf9HgP9HgP9Hgf9Hgf9If/9Gf/9JgP9Hf/9Hgf9Hgf9Hgf9HgP9Ggf9Ggf9Hf/9McP9HgP9Hgf8A23ijAAAAFnRSTlMAmSGDj3FB7985TBMQr6G/X89pVgq/Au04/QAAAS5JREFUSMfdlNkWgyAMRFkSkIK4lv//1CLt0cpWeO28iblMchgg/ym2rRwopRw31lAugH6JK1KXxlAHnCOHN6Kr9dyXoNKfL4UHsVeA2f9nt3n8Dmtl3LQDDZSymkEypKhZAOXJ2g4U9nJHa8a23JOiVGQO5uoz1sPvld3m0QWwMrD1AnM3YK1giZTNAwIW6QqSixWx7+R+aLhnbHCuixhdg6YvA9ekaw7eBlzJTCaWgGiTucYTWKI/YLLGwwnI1DpHyBO4rz+PY0RUaa8FQBwx9No81wQYomnQTkwTcAQ0iBHS6LC/Ad3oIMLdC7dgLgBpZtQ6H1kb8kD/OcQhsCHJBqLlpZLuicMky1lC1yQ8AdMGsM4bZ8kl03unCbO/6kcTPzQ4lh4mOYzIyB/pBbdnSf64MvFTAAAAAElFTkSuQmCC" 
                     className="w-[18px] h-[20px] mr-2" alt="password icon" />
                <span className="text-[#959595] text-[14px]">Password</span>
              </div>
              <div className="relative h-[40px] flex items-center border-[2px] border-[#faa09d] rounded-[8px] pl-3 pr-10 bg-white">
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value.replace(/[^\w\.\/]/ig, ''))}
                  placeholder="Please Enter Password"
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

            {/* Buttons */}
            <div className="flex flex-col items-center w-full mt-4">
              <button 
                type="submit"
                className="w-[90%] h-[40px] rounded-full text-white font-bold text-[20px] mb-4 shadow-sm"
                style={{ background: 'linear-gradient(180deg,#cfd1df 0%,#c8cada 100%)' }}
              >
                Login
              </button>
              
              <button 
                type="button"
                onClick={() => navigate('/register')}
                className="w-[90%] h-[43px] rounded-full text-red-500 font-semibold text-[20px] bg-white border border-red-500 shadow-md flex items-center justify-center"
              >
                Register
              </button>
            </div>

            {/* Footer */}
            <div className="flex w-full mt-10 mb-4">
              <div className="w-1/2 flex flex-col items-center justify-center cursor-pointer">
                <img src="/images/forgetpassword-efa5d149.png" className="w-10 h-10 object-contain mb-1" alt="forget password" />
                <p className="text-center text-[12px] text-gray-700">Forget Password</p>
              </div>
              <div className="w-1/2 flex flex-col items-center justify-center cursor-pointer">
                <img src="/images/customer-5ef38c22.png" className="w-10 h-10 object-contain mb-1" alt="customer service" />
                <p className="text-center text-[12px] text-gray-700">Contact US</p>
              </div>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
