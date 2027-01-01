import { useState } from 'react';
import CreateListingSection from '../components/dashboard/CreateListingSection';
import MyListingsSection from '../components/dashboard/MyListingsSection';
import ProfileSection from '../components/dashboard/ProfileSection';

const TABS = [
  { id: 'create', label: 'Create Listing' },
  { id: 'listings', label: 'My Listings' },
  { id: 'profile', label: 'Profile' },
];

const INITIAL_PROFILE = {
  fullName: 'Lakshmi Devi',
  businessName: 'Lakshmi Homemade Pickles',
  phone: '9876543210',
  city: 'Vijayawada',
  preferredLanguage: 'bilingual',
};

const INITIAL_LISTINGS = [
  {
    id: 'sample-avakaya',
    title: 'Homemade Avakaya Pickle',
    category: 'Homemade Snacks & Pickles',
    price: 250,
    quantity: '500g jar',
    deliveryArea: 'Vijayawada same-day delivery',
    status: 'Ready',
    teluguAd:
      'మా ఇంట్లో స్వచ్ఛమైన వేరుశెనగ నూనెతో చేసిన ఆవకాయ పచ్చడి — 500గ్రా ₹250. విజయవాడలో అదే రోజు డెలివరీ అందుబాటులో ఉంది.',
    englishAd:
      'Homemade Avakaya Pickle made with pure groundnut oil — 500g jar ₹250. Same-day delivery available in Vijayawada.',
  },
  {
    id: 'sample-sunnunda',
    title: 'Ghee Minapa Sunnunda',
    category: 'Homemade Snacks & Pickles',
    price: 320,
    quantity: '500g box (12 pcs)',
    deliveryArea: 'Vijayawada & Guntur pickup/delivery',
    status: 'Draft',
    teluguAd:
      'స్వచ్ఛమైన నెయ్యితో తయారు చేసిన మినప సున్నుండలు — 500గ్రా ₹320. విజయవాడ మరియు గుంటూరులో డెలివరీ అందుబాటులో ఉంది.',
    englishAd:
      'Homemade Ghee Minapa Sunnunda (12 pcs) — 500g box ₹320. Delivery and pickup in Vijayawada & Guntur.',
  },
];

export default function SellerDashboardPage() {
  const [activeTab, setActiveTab] = useState('create');
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [listings, setListings] = useState(INITIAL_LISTINGS);

  const handleCreateListing = (newListing) => {
    setListings((prev) => [newListing, ...prev]);
  };

  const handleDeleteListing = (listingId) => {
    setListings((prev) => prev.filter((item) => item.id !== listingId));
  };

  return (
    <main className="mx-auto w-full max-w-4xl px-page-x py-6 sm:py-10">
      {/* Seller Summary Header */}
      <section className="card p-5 sm:p-6" aria-labelledby="dashboard-heading">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge badge-brand">Seller Dashboard</span>
              <span className="badge badge-warning">Local Session Preview</span>
            </div>
            <h1
              id="dashboard-heading"
              className="mt-3 text-xl font-bold tracking-tight text-ink sm:text-2xl"
            >
              {profile.businessName}
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              {profile.fullName} · {profile.city} · {listings.length}{' '}
              {listings.length === 1 ? 'listing' : 'listings'}
            </p>
          </div>
        </div>

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Seller dashboard sections"
          className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4 sm:inline-flex"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`btn px-3 text-xs sm:px-4 sm:text-sm ${
                  isSelected ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {tab.id === 'listings'
                  ? `${tab.label} (${listings.length})`
                  : tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Tab Panel */}
      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="mt-6"
      >
        {activeTab === 'create' && (
          <CreateListingSection
            onCreateListing={handleCreateListing}
            onViewListings={() => setActiveTab('listings')}
          />
        )}

        {activeTab === 'listings' && (
          <MyListingsSection
            listings={listings}
            onDeleteListing={handleDeleteListing}
            onCreateNew={() => setActiveTab('create')}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileSection
            profile={profile}
            onUpdateProfile={setProfile}
          />
        )}
      </div>
    </main>
  );
}
