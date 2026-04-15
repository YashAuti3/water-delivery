import { useState } from 'react';
import './SubscriptionPage.css';

export default function SubscriptionPage() {
  const [selectedCategory, setSelectedCategory] = useState('individual');

  const subscriptions = {
    individual: [
      {
        id: 1,
        name: 'Basic',
        price: 30,
        period: '/week',
        desc: '1 x 5L bottle',
        features: [
          '1 x 5L bottle per week',
          'Free delivery',
          'Cancel anytime',
          'Earn 30 points'
        ],
      },
      {
        id: 2,
        name: 'Plus',
        price: 50,
        period: '/week',
        desc: '2 x 5L bottles',
        features: [
          '2 x 5L bottles per week',
          'Free & fast delivery',
          'Priority support',
          'Free bottle swap'
        ],
        badge: 'Popular',
      },
      {
        id: 3,
        name: 'Premium',
        price: 80,
        period: '/week',
        desc: '4 x 5L bottles',
        features: [
          '4 x 5L bottles per week',
          'Express delivery',
          '24/7 support',
          'Birthday discount 20%'
        ],
        badge: 'Best Value',
      },
    ],
    home: [
      {
        id: 4,
        name: 'Starter Home',
        price: 40,
        period: '/week',
        desc: '1 x 20L bottle',
        features: [
          '1 x 20L bottle per week',
          'Free water cooler rental',
          'Basic maintenance',
          'Family of up to 4'
        ],
      },
      {
        id: 5,
        name: 'Family Plus',
        price: 70,
        period: '/week',
        desc: '2 x 20L bottles',
        features: [
          '2 x 20L bottles per week',
          'Premium water cooler',
          'Free maintenance',
          'Bottle replacement free'
        ],
        badge: 'Most Popular',
      },
      {
        id: 6,
        name: 'Family Premium',
        price: 120,
        period: '/week',
        desc: '4 x 20L bottles',
        features: [
          '4 x 20L bottles per week',
          'Premium water cooler included',
          '24/7 emergency service',
          'Multiple delivery addresses'
        ],
        badge: 'Best Value',
      },
    ],
    corporate: [
      {
        id: 7,
        name: 'Startup',
        price: 5000,
        period: '/month',
        desc: 'For 10-20 employees',
        features: [
          'Unlimited water supply',
          '2 water coolers',
          'Free maintenance',
          'Volume discount 15%'
        ],
      },
      {
        id: 8,
        name: 'Business',
        price: 12000,
        period: '/month',
        desc: 'For 20-50 employees',
        features: [
          'Unlimited water supply',
          '5 water coolers',
          'Priority support',
          'Dedicated account manager'
        ],
        badge: 'Popular',
      },
      {
        id: 9,
        name: 'Enterprise',
        price: 25000,
        period: '/month',
        desc: 'For 50+ employees',
        features: [
          'Unlimited water supply',
          'Unlimited coolers',
          '24/7 premium support',
          'Custom solutions'
        ],
        badge: 'Enterprise',
      },
    ]
  };

  const plans = subscriptions[selectedCategory];

  return (
    <div className="subscriptions-page">
      <div className="page">
        <h2>Subscription Plans</h2>
        
        {/* CATEGORY TABS */}
        <div className="category-tabs">
          <button 
            className={`category-tab ${selectedCategory === 'individual' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('individual')}
          >
            👤 Individual
          </button>
          <button 
            className={`category-tab ${selectedCategory === 'home' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('home')}
          >
            🏠 Home
          </button>
          <button 
            className={`category-tab ${selectedCategory === 'corporate' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('corporate')}
          >
            🏢 Corporate
          </button>
        </div>

        {/* DESCRIPTION */}
        <div className="category-description">
          {selectedCategory === 'individual' && (
            <p>Perfect for personal use. 5L portable bottles ideal for office or travel.</p>
          )}
          {selectedCategory === 'home' && (
            <p>Ideal for families and households. 20L bottles with water cooler support.</p>
          )}
          {selectedCategory === 'corporate' && (
            <p>Tailored solutions for businesses and offices. Bulk supply with premium support.</p>
          )}
        </div>

        {/* PLANS GRID */}
        <div className="subscription-grid">
          {plans.map((plan) => (
            <div key={plan.id} className="subscription-card">
              {plan.badge && <div className="subscription-badge">{plan.badge}</div>}
              <h3 className="subscription-title">{plan.name}</h3>
              <p className="subscription-desc">{plan.desc}</p>
              <div className="subscription-price">
                ₹{plan.price}<span style={{ fontSize: '0.7rem', marginLeft: '4px' }}>{plan.period}</span>
              </div>
              <ul className="subscription-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="feature-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="subscribe-btn">
                Subscribe Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
