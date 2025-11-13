import { useState } from 'react';
import { Check, CreditCard, Calendar, Zap } from 'lucide-react';
import useAuthStore from '../store/authStore';
import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  minutes: string;
  features: string[];
  buttonText: string;
  disabled: boolean;
  current?: boolean;
  popular?: boolean;
}

const BillingPage = () => {
  const { user } = useAuthStore() as { user: any | null };
  const [plans] = useState<Plan[]>([
    {
      id: 'free',
      name: 'Free Plan',
      price: '$0',
      period: '/month',
      minutes: '15 minutes/month',
      features: ['Basic guidance', 'Essential duas', 'Limited support'],
      buttonText: 'Current Plan',
      disabled: true,
      current: false
    },
    {
      id: 'basic',
      name: 'Basic Plan',
      price: '$14.99',
      period: '/month',
      minutes: '200 minutes monthly',
      features: ['All rituals & Duas', 'Multilingual support', 'Email support'],
      buttonText: 'Upgrade',
      disabled: false,
      current: false,
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      price: '$29.99',
      period: '/month',
      minutes: '500 minutes monthly',
      features: ['Priority responses', 'Family sharing', 'Advanced guidance', 'Priority support'],
      buttonText: 'Upgrade',
      disabled: false,
      current: false,
      popular: true
    },
    {
      id: 'hajj',
      name: 'Hajj Package',
      price: '$49',
      period: ' one-time',
      minutes: '60 days unlimited',
      features: ['Perfect for pilgrimage', 'Unlimited calls', '24/7 availability', 'Complete Hajj journey'],
      buttonText: 'Select Plan',
      disabled: false,
      current: false
    }
  ]);

  if (!user) return <div>Loading...</div>;

  
  const updatedPlans = plans.map((p) => ({
    ...p,
    current: p.id === user.plan
  }));

  const currentPlan = updatedPlans.find((p) => p.current) || updatedPlans[0];


  const minutesUsed = user.minutesUsed || 0;
  const minutesAllowed = user.unlimitedMinutes ? minutesUsed : user.minutesAllowed || 0;

  const usagePercent =
    minutesAllowed === 0 || user.unlimitedMinutes
      ? 100
      : Math.min((minutesUsed / minutesAllowed) * 100, 100);

  

  
  const handlePlanSelect = async (planId: string) => {
    if (!user) return;
    if (planId === user.plan) return;

    try {
      const res = await axios.post(`${BACKEND_URL}/api/billing/create-checkout-session`, {
        plan: planId,
        userId: user.id
      });
      window.location.href = res.data.url;
    } catch (err: any) {
      console.error('Checkout error:', err);
      alert(err.response?.data?.error || 'Payment failed');
    }
  };
const handleManageBilling = async () => {
  try {
    const res = await axios.post(
      `${BACKEND_URL}/api/billing/manage-billing`,
      {},
      { withCredentials: true }
    );

    if (res.data.url) {
      window.location.href = res.data.url; 
    } else {
      alert(res.data.message || "Unable to open billing portal");
    }
  } catch (err:any) {
    console.error("Manage billing error:", err);
    alert(err.response?.data?.message || "Failed to open billing portal");
  }
};

  return (
    <div className="pt-24 pb-16 min-h-screen bg-background-off">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-12">
            <h1 className="heading-2 mb-2">Billing & Plans</h1>
            <p className="text-lg text-gray-600">
              Manage your subscription and choose the perfect plan for your Hajj journey
            </p>
          </div>

         
          <div className="card mb-12 bg-gradient-to-r from-primary/5 to-primary/10 border-2 border-primary/20">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-6 md:mb-0">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white">
                    <CreditCard size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{currentPlan.name}</h3>
                    <p className="text-sm text-gray-600">Your current subscription</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <Zap size={16} className="text-primary" />
                    <span className="text-sm text-gray-700">
                      {user.unlimitedMinutes
                        ? 'Unlimited'
                        : `${minutesUsed}/${minutesAllowed}`} minutes used
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-primary" />
                    <span className="text-sm text-gray-700">
                      Renews on {user.expiresAt || 'Jan 30, 2025'}
                    </span>
                  </div>
                </div>

              
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Monthly Usage</span>
                    <span className="font-medium">
                      {user.unlimitedMinutes ? 'Unlimited' : `${usagePercent.toFixed(1)}%`}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: user.unlimitedMinutes ? '100%' : `${usagePercent}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button className="btn btn-outline" onClick={handleManageBilling}>
                  Manage Billing
                </button>
                {!user.unlimitedMinutes && (
                  <button className="btn btn-primary" onClick={() => handlePlanSelect(currentPlan.id)}>
                    Upgrade Plan
                  </button>
                )}
              </div>
            </div>
          </div>

         
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-center mb-8">Choose Your Plan</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {updatedPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={`card relative transition-all duration-300 ${
                    plan.current
                      ? 'border-2 border-primary bg-primary/5'
                      : plan.popular
                        ? 'border-2 border-accent bg-accent/5 transform scale-105'
                        : 'border border-gray-200 hover:border-primary/30 hover:shadow-lg'
                  }`}
                >
                  {plan.popular && !plan.current && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}

                  {plan.current && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                        Current Plan
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                    <div className="mb-2">
                      <span className="text-3xl font-bold text-primary">{plan.price}</span>
                      <span className="text-gray-600">{plan.period}</span>
                    </div>
                    <p className="text-gray-600 font-medium">{plan.minutes}</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check size={16} className="text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handlePlanSelect(plan.id)}
                    disabled={plan.current || plan.disabled}
                    className={`w-full btn ${
                      plan.current
                        ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                        : plan.popular
                          ? 'btn-primary'
                          : 'btn-outline'
                    }`}
                  >
                    {plan.current ? 'Current Plan' : plan.buttonText}
                  </button>
                </div>
              ))}
            </div>
          </div>

       
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <CreditCard size={20} className="text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Billing Information</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">Payment Method</h4>
                <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                    <CreditCard size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">{user.paymentMethod || '•••• •••• •••• 4242'}</p>
                    <p className="text-sm text-gray-600">
                      Expires {user.expiresAt || '12/26'}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Billing Address</h4>
                <div className="p-3 border border-gray-200 rounded-lg">
                  <p className="font-medium">{user.fullName || 'Ahmed Ibrahim'}</p>
                  <p className="text-sm text-gray-600">{user.billingAddress || '123 Main Street'}</p>
                  <p className="text-sm text-gray-600">New York, NY 10001</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <button className="btn btn-outline mr-3">Update Payment Method</button>
              <button className="btn btn-outline">Update Billing Address</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillingPage;
