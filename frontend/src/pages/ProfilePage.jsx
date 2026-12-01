import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FiUser, FiLock, FiMapPin, FiSave } from 'react-icons/fi';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, updateProfile } = useAuthStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [passwordForm, setPasswordForm] = useState({ password: '', confirmPassword: '' });
  const [saving, setSaving] = useState(false);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    await updateProfile(profileForm);
    setSaving(false);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordForm.password !== passwordForm.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (passwordForm.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setSaving(true);
    await updateProfile({ password: passwordForm.password });
    setPasswordForm({ password: '', confirmPassword: '' });
    setSaving(false);
  };

  const tabs = [
    { id: 'profile', label: 'My Profile', icon: FiUser },
    { id: 'password', label: 'Change Password', icon: FiLock },
    { id: 'addresses', label: 'Addresses', icon: FiMapPin },
  ];

  return (
    <>
      <Helmet><title>My Profile — Rajeshahi</title></Helmet>
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-maroon mb-6">My Account</h1>

        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-cream border border-gold/20 p-4">
              <div className="text-center mb-4 pb-4 border-b border-gold/20">
                <div className="w-16 h-16 bg-maroon rounded-full flex items-center justify-center text-gold text-2xl font-bold mx-auto mb-2">
                  {user?.name?.charAt(0)}
                </div>
                <p className="font-bold text-maroon text-sm">{user?.name}</p>
                <p className="text-xs text-gray-400">{user?.email}</p>
              </div>
              <nav className="space-y-1">
                {tabs.map(({ id, label, icon: Icon }) => (
                  <button key={id} onClick={() => setActiveTab(id)}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold transition-colors text-left ${
                      activeTab === id ? 'bg-maroon text-gold' : 'text-maroon hover:bg-cream'
                    }`}>
                    <Icon size={15} /> {label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            {activeTab === 'profile' && (
              <div className="bg-white border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-maroon mb-5">Personal Information</h2>
                <form onSubmit={handleProfileSave} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Full Name</label>
                    <input value={profileForm.name} onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gold text-maroon" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Email</label>
                    <input value={user?.email} disabled className="w-full border border-gray-100 px-4 py-3 text-sm bg-gray-50 text-gray-400" />
                    <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Phone Number</label>
                    <input value={profileForm.phone} onChange={e => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gold text-maroon" />
                  </div>
                  <button type="submit" disabled={saving}
                    className="flex items-center gap-2 bg-maroon text-gold px-6 py-2.5 text-sm font-bold tracking-widest uppercase hover:bg-maroon-dark transition-colors disabled:opacity-60">
                    <FiSave size={15} /> {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'password' && (
              <div className="bg-white border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-maroon mb-5">Change Password</h2>
                <form onSubmit={handlePasswordChange} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">New Password</label>
                    <input type="password" required value={passwordForm.password}
                      onChange={e => setPasswordForm({ ...passwordForm, password: e.target.value })}
                      className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gold text-maroon"
                      placeholder="Minimum 6 characters" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Confirm New Password</label>
                    <input type="password" required value={passwordForm.confirmPassword}
                      onChange={e => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                      className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gold text-maroon"
                      placeholder="Re-enter new password" />
                  </div>
                  <button type="submit" disabled={saving}
                    className="flex items-center gap-2 bg-maroon text-gold px-6 py-2.5 text-sm font-bold tracking-widest uppercase hover:bg-maroon-dark transition-colors disabled:opacity-60">
                    <FiLock size={15} /> {saving ? 'Updating...' : 'Update Password'}
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="bg-white border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-maroon mb-5">Saved Addresses</h2>
                {user?.addresses?.length > 0 ? (
                  <div className="space-y-3">
                    {user.addresses.map((addr, i) => (
                      <div key={i} className="border border-gray-100 p-4 hover:border-gold/40 transition-colors">
                        <p className="text-xs font-bold text-gold tracking-widest uppercase mb-1">{addr.label}</p>
                        <p className="text-sm text-gray-600">{addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}</p>
                        <p className="text-sm text-gray-600">{addr.city}, {addr.state} — {addr.pincode}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm">No saved addresses yet. Add one during checkout.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
