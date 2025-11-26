import React, { useState, useRef } from 'react';
import { User, DocumentUpload, Camera } from '../components/common/Icons';
import KycUpload from '../components/KycUpload';

interface ProfilePageProps {
  onLogout: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onLogout }) => {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) { // 2MB limit
      alert('File size cannot exceed 2MB.');
      return;
    }

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      alert('Invalid file type. Please upload a JPG, PNG, or WebP image.');
      return;
    }
    
    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col items-center justify-start text-center h-full animate-fade-in space-y-8">
      {/* User Info */}
      <div>
        <div className="relative group">
          <div className="bg-gray-800 rounded-full w-36 h-36 mb-4 flex items-center justify-center overflow-hidden">
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <User className="w-24 h-24 text-gray-400" />
            )}
          </div>
          <button 
            onClick={handleImageUploadClick}
            className="absolute bottom-4 right-0 bg-emerald-500 text-white p-2 rounded-full transform transition-all duration-300 group-hover:scale-110 hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-emerald-500"
            aria-label="Upload profile photo"
          >
            <Camera className="w-5 h-5" />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/jpeg,image/png,image/webp"
          />
        </div>
        <h2 className="text-2xl font-bold text-white">John Doe</h2>
        <p className="text-gray-400">john.doe@example.com</p>
      </div>

      {/* KYC Section */}
      <div className="w-full max-w-md bg-gray-800 rounded-xl p-6 space-y-4">
          <h3 className="text-xl font-bold text-white text-left">KYC Verification</h3>
          <p className="text-sm text-gray-400 text-left pb-2">
            Please upload the following documents to complete your profile verification.
          </p>
          <KycUpload documentName="Aadhaar Card" Icon={DocumentUpload} />
          <KycUpload documentName="PAN Card" Icon={DocumentUpload} />
      </div>


      {/* Action Buttons */}
      <div className="w-full max-w-md">
        <button className="w-full bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors">
            Account Settings
        </button>
        <button className="w-full mt-4 bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors">
            Help & Support
        </button>
        <button 
          onClick={onLogout}
          className="w-full mt-4 bg-red-600/20 text-red-300 font-semibold py-3 px-4 rounded-lg hover:bg-red-600/30 transition-colors">
            Log Out
        </button>
      </div>
    </div>
  );
};

// Add fade-in animation to tailwind config or a style tag if needed.
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.5s ease-in-out forwards;
}
`;
document.head.appendChild(style);

export default ProfilePage;