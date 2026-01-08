import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Building, Edit2, Save, X, LogOut, Settings, Bell, Lock } from 'lucide-react';

const UserProfileView = ({ setActiveTab, setIsLoggedIn }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Dr. Alex Sterling',
    email: 'alex.sterling@insightflow.io',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    organization: 'Clinical Research Center',
    role: 'Clinical Data Manager',
    department: 'Data Operations',
    lastLogin: 'Today, 10:42 AM',
  });

  const [formData, setFormData] = useState(profileData);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setProfileData(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(profileData);
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleLogout = () => {
    setIsLoggedIn && setIsLoggedIn(false);
    setActiveTab('Home');
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl shadow-lg p-8">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-400 to-teal-400 flex items-center justify-center border-4 border-white shadow-lg">
              <User size={48} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">{profileData.name}</h1>
              <p className="text-blue-100">{profileData.role}</p>
              <p className="text-blue-200 text-sm mt-1">{profileData.organization}</p>
            </div>
          </div>
          {!isEditing && (
            <button 
              onClick={handleEdit}
              className="flex items-center gap-2 bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors"
            >
              <Edit2 size={18} /> Edit Profile
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact Information */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h2>
            
            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                  <input 
                    type="text" 
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button 
                    onClick={handleSave}
                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center justify-center gap-2"
                  >
                    <Save size={18} /> Save Changes
                  </button>
                  <button 
                    onClick={handleCancel}
                    className="flex-1 bg-slate-100 text-slate-700 py-2 rounded-lg font-medium hover:bg-slate-200 flex items-center justify-center gap-2"
                  >
                    <X size={18} /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-start gap-4 pb-4 border-b border-slate-200">
                  <Mail className="text-blue-600 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-slate-500">Email Address</p>
                    <p className="font-medium text-slate-900">{profileData.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 pb-4 border-b border-slate-200">
                  <Phone className="text-blue-600 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-slate-500">Phone Number</p>
                    <p className="font-medium text-slate-900">{profileData.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 pb-4 border-b border-slate-200">
                  <MapPin className="text-blue-600 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-slate-500">Location</p>
                    <p className="font-medium text-slate-900">{profileData.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Building className="text-blue-600 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-slate-500">Organization</p>
                    <p className="font-medium text-slate-900">{profileData.organization}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Professional Information */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Professional Information</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4 pb-4 border-b border-slate-200">
                <User className="text-blue-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-slate-500">Job Title</p>
                  <p className="font-medium text-slate-900">{profileData.role}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 pb-4 border-b border-slate-200">
                <Building className="text-blue-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-slate-500">Department</p>
                  <p className="font-medium text-slate-900">{profileData.department}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <User className="text-blue-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-slate-500">Last Login</p>
                  <p className="font-medium text-slate-900">{profileData.lastLogin}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar: Settings & Security */}
        <div className="space-y-6">
          {/* Account Settings */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h3 className="font-bold text-lg text-slate-900 mb-4">Account Settings</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-50 transition-colors text-left">
                <Settings size={20} className="text-blue-600" />
                <span className="font-medium text-slate-700">Preferences</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-50 transition-colors text-left">
                <Bell size={20} className="text-blue-600" />
                <span className="font-medium text-slate-700">Notifications</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-50 transition-colors text-left">
                <Lock size={20} className="text-blue-600" />
                <span className="font-medium text-slate-700">Change Password</span>
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h3 className="font-bold text-lg text-slate-900 mb-4">Activity Summary</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-slate-600">Studies Managed</span>
                  <span className="text-2xl font-bold text-blue-600">8</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-slate-600">Reports Generated</span>
                  <span className="text-2xl font-bold text-teal-600">24</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-teal-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-red-50 rounded-xl border border-red-200 p-6">
            <h3 className="font-bold text-lg text-red-900 mb-4">Danger Zone</h3>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileView;
