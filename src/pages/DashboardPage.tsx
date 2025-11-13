import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mic, BarChart3, Lightbulb, User, CreditCard, LogOut, X } from 'lucide-react';
import useAuthStore from '../store/authStore';
import Cookies from 'js-cookie';
import { VapiWidget } from '@vapi-ai/client-sdk-react';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
const DashboardPage = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showPopup, setShowPopup] = useState(false);
  const { user, logout, setSubscription, incrementMinutesUsed } = useAuthStore();
  const navigate = useNavigate();

  const languages = ['English', 'Arabic', 'Urdu', 'French'];


  useEffect(() => {
    const fetchSubscription = async () => {
      if (!user) return;
      try {
        const res = await fetch(`${BACKEND_URL}/api/subscription/me`, {
          credentials: 'include',
        });
        const data = await res.json();
        setSubscription(data);
      } catch (err) {
        console.error('Failed to fetch subscription:', err);
      }
    };
    fetchSubscription();
  }, [user, setSubscription]);

  const handleStartCall = () => {
    if (user && !user.unlimitedMinutes) incrementMinutesUsed(1);
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const handleTabChange = async (tab: string) => {
    if (tab === 'logout') {
      try {
        await fetch(`${BACKEND_URL}/api/auth/logout`, {
          method: 'POST',
          credentials: 'include',
        });
      } catch (err) {
        console.error('Backend logout failed', err);
      } finally {
        Cookies.remove('token');
        logout();
        navigate('/login');
      }
      return;
    }
    setActiveTab(tab);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-background-off">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-8">
            <h1 className="heading-2 mb-2">Hajj Voice Assistant Dashboard</h1>
            {user && (
              <p className="text-lg text-gray-600">
                Welcome back, <span className="font-medium text-primary">{user.fullName}</span>
              </p>
            )}
          </div>


          <div className="bg-white rounded-2xl shadow-card p-2 mb-8">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleTabChange('dashboard')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${activeTab === 'dashboard'
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                  }`}
              >
                <BarChart3 size={18} />
                Dashboard
              </button>
              <button
                onClick={() => handleTabChange('billing')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${activeTab === 'billing'
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                  }`}
              >
                <CreditCard size={18} />
                <Link to="/billing">Billing</Link>
              </button>
              <button
                onClick={() => handleTabChange('profile')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${activeTab === 'profile'
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                  }`}
              >
                <User size={18} />
                Profile
              </button>
              <button
                onClick={() => handleTabChange('logout')}
                className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-red-600 hover:bg-red-50 transition-all ml-auto"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>


          {activeTab === 'dashboard' && (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="card text-center">
                  <div className="mb-8">
                    <button
                      onClick={handleStartCall}
                      className="w-48 h-48 mx-auto rounded-full bg-primary hover:bg-primary-light text-white font-bold text-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                    >
                      <div className="text-center">
                        <Mic size={48} className="mx-auto mb-2" />
                        <div>Talk with Hajj</div>
                        <div>Assistant</div>
                      </div>
                    </button>
                  </div>


                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-4 text-gray-800">Select Language</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {languages.map((language) => (
                        <label
                          key={language}
                          className="flex items-center p-3 border-2 rounded-xl cursor-pointer transition-all hover:bg-gray-50"
                          style={{
                            borderColor: selectedLanguage === language ? '#2563eb' : '#e5e7eb',
                            backgroundColor: selectedLanguage === language ? '#eff6ff' : 'transparent',
                          }}
                        >
                          <input
                            type="radio"
                            name="language"
                            value={language}
                            checked={selectedLanguage === language}
                            onChange={(e) => setSelectedLanguage(e.target.value)}
                            className="sr-only"
                          />
                          <div className="flex items-center">
                            <div
                              className="w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center"
                              style={{
                                borderColor: selectedLanguage === language ? '#2563eb' : '#d1d5db',
                              }}
                            >
                              {selectedLanguage === language && (
                                <div className="w-2 h-2 rounded-full bg-primary"></div>
                              )}
                            </div>
                            <span className="font-medium">{language}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>


              <div className="space-y-6">

                <div className="card">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <BarChart3 size={20} className="text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold">Usage Stats</h3>
                  </div>
                  {user && (
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Minutes used this month</span>
                          <span className="font-medium">
                            {user.unlimitedMinutes
                              ? 'Unlimited'
                              : `${user.minutesUsed}/${user.minutesAllowed}`}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{
                              width: user.unlimitedMinutes
                                ? '100%'
                                : `${(user.minutesUsed / user.minutesAllowed) * 100}%`,
                            }}
                          ></div>
                        </div>
                        <p className="text-sm text-gray-600">
                          You have{' '}
                          <span className="font-medium text-primary">
                            {user.unlimitedMinutes ? 'Unlimited' : user.remainingMinutes}
                          </span>{' '}
                          minutes remaining
                        </p>
                      </div>
                    </div>
                  )}
                </div>


                <div className="card">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <Lightbulb size={20} className="text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold">Quick Tips</h3>
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-gray-700 mb-2">Try asking:</p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        What's the first ritual of Hajj?
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        Recite Dua for Tawaf
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        Explain Sa'i steps
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
 {/* 
          {showPopup && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
              <div className="bg-white rounded-3xl shadow-xl p-6 w-96 max-w-full relative animate-fadeIn">
                <button
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 transition"
                  onClick={handleClosePopup}
                >
                  <X size={24} />
                </button>

                <div className="text-center mb-4">
                  <h2 className="text-2xl font-bold text-primary mb-2">Hajj Voice Assistant</h2>
                  <p className="text-gray-600 text-sm">
                    Ask questions, get guidance, or recite duas. Select your preferred language and start.
                  </p>
                </div>

                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mic size={32} className="text-primary" />
                  </div>
                </div>

                <div className="flex justify-center">
                  <VapiWidget
                    publicKey="80a32321-3d84-4c11-91d9-af130b5184d0"
                    assistantId="25423850-b652-45dd-960a-c944ecbbd1f5"
                    mode="voice"
                    theme="light"
                    size="compact"
                    mainLabel="Talk with Hajj Assistant"
                    startButtonText="Start Voice Chat"
                    endButtonText="End Call"
                    emptyVoiceMessage="Click to start Hajj Assistant"
                    showTranscript={true}
                    onCallStart={() => console.log('Call started')}
                    onCallEnd={() => console.log('Call ended')}
                    onError={(err) => console.error('Vapi error:', err)}
                  />
                </div>
              </div>
            </div>
          )}
*/}
{showPopup && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
    <div className="bg-white rounded-3xl shadow-xl p-6 w-96 max-w-full relative animate-fadeIn">
      <button
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 transition"
        onClick={handleClosePopup}
      >
        <X size={24} />
      </button>

      <div className="text-center mb-4">
        <h2 className="text-2xl font-bold text-primary mb-2">Hajj Voice Assistant</h2>
        <p className="text-gray-600 text-sm">
          Ask questions, get guidance, or recite duas. Select your preferred language and start.
        </p>
      </div>

      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <Mic size={32} className="text-primary" />
        </div>
      </div>

      <div className="flex justify-center">
        <VapiWidget
            publicKey={import.meta.env.VITE_VAPI_PUBLIC_KEY}
            assistantId={import.meta.env.VITE_ASSISTANT_ID}
          mode="voice"
          theme="light"
          size="compact"
          mainLabel="Talk with Hajj Assistant"
          startButtonText="Start Voice Chat"
          endButtonText="End Call"
          emptyVoiceMessage="Click to start Hajj Assistant"
          showTranscript={true}
          onCallStart={() => console.log('Call started')}
          onCallEnd={() => console.log('Call ended')}
          onError={(err) => console.error('Vapi error:', err)}
        />
      </div>
    </div>
  </div>
)}

        </div>
      </div>
    </div>
  );
};

export default DashboardPage;


