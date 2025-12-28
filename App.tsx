
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { PincodeInfo } from './types';
import { searchPincodes, getPincodesByState, getUniqueStates } from './services/pincodeService';
import PincodeCard from './components/PincodeCard';
import AdPlaceholder from './components/AdPlaceholder';
import { AD_SLOTS } from './config';

// --- Shared Layout Components ---

const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center py-20">
    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
    <p className="text-gray-500 font-medium animate-pulse">Scanning National Database...</p>
  </div>
);

const Header = () => (
  <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
    <div className="container mx-auto px-4 py-4 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
          <i className="fas fa-mail-bulk text-xl"></i>
        </div>
        <div>
          <span className="text-xl font-bold text-gray-900 block leading-none">IndiaPincode</span>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">National Directory</span>
        </div>
      </Link>
      <nav className="hidden md:flex items-center gap-8">
        <Link to="/" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Home</Link>
        <Link to="/states" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Browse States</Link>
      </nav>
      <div className="flex items-center gap-4">
        <div className="hidden sm:block">
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-bold">AI POWERED</span>
        </div>
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-gray-900 text-white mt-20 pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center text-white">
              <i className="fas fa-mail-bulk"></i>
            </div>
            <span className="text-lg font-bold">IndiaPincode Hub</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            The ultimate national portal for Indian Postal Index Numbers. Powered by AI to provide real-time data for every village and city.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-gray-100">Quick Links</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-blue-400 transition-colors">Search Pincode</Link></li>
            <li><Link to="/states" className="hover:text-blue-400 transition-colors">Browse States</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-gray-100">Popular Regions</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link to="/state/Maharashtra" className="hover:text-blue-400">Maharashtra</Link></li>
            <li><Link to="/state/Karnataka" className="hover:text-blue-400">Karnataka</Link></li>
            <li><Link to="/state/Delhi" className="hover:text-blue-400">Delhi</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-gray-100">AdSense</h4>
          <p className="text-xs text-gray-500 mb-4">Monetize your high-traffic pincode directory easily.</p>
          <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
            <p className="text-[10px] text-blue-400 font-bold tracking-widest mb-1">REVENUE READY</p>
            <p className="text-[10px] text-gray-500">Google Ads optimized layout</p>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
        <p>© 2024 IndiaPincode Hub. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<PincodeInfo[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [states, setStates] = useState<string[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    getUniqueStates().then(setStates);
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      const data = await searchPincodes(query);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <section className="bg-blue-700 text-white pt-20 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">National Pincode Directory</h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Search 1,50,000+ locations instantly. Villages, Towns, Cities.
          </p>
          
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row gap-3 bg-white p-2.5 rounded-2xl shadow-2xl border-4 border-blue-500/30">
              <div className="flex-1 relative">
                <i className="fas fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Enter Locality (e.g. Tiruchanur), Pincode, or City..."
                  className="w-full bg-transparent border-none focus:ring-0 pl-12 pr-4 py-4 text-gray-900 text-lg font-medium"
                />
              </div>
              <button 
                type="submit"
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg active:scale-95 disabled:opacity-50"
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </form>
        </div>
      </section>

      <main className="container mx-auto px-4 -mt-16 relative z-20 pb-20">
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 min-h-[400px]">
          {loading ? (
            <LoadingSpinner />
          ) : searched ? (
            <div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800">
                  Search Results <span className="text-blue-600 ml-1">({results.length})</span>
                </h2>
                <button 
                  onClick={() => { setSearched(false); setQuery(''); setResults([]); }}
                  className="text-sm font-bold text-gray-400 hover:text-blue-600"
                >
                  Clear
                </button>
              </div>

              {results.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.map((item, idx) => (
                    <PincodeCard 
                      key={`${item.pincode}-${idx}`} 
                      info={item} 
                      onClick={(info) => navigate(`/pincode/${info.pincode}`)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-gray-50 rounded-2xl">
                  <i className="fas fa-search-minus text-6xl text-gray-200 mb-6"></i>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">No results for "{query}"</h3>
                  <p className="text-gray-500">Check the spelling or try searching for the main district.</p>
                </div>
              )}
              
              <AdPlaceholder slot={AD_SLOTS.HOME_RESULTS_MIDDLE} format="horizontal" />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                  <i className="fas fa-map-marked-alt text-blue-600"></i>
                  Browse by States
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {states.map(state => (
                    <Link 
                      key={state}
                      to={`/state/${state}`}
                      className="p-4 bg-gray-50 border border-gray-100 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all text-center group"
                    >
                      <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-700">{state}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <div className="bg-gray-900 p-8 rounded-2xl text-white shadow-lg border border-gray-800">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <i className="fas fa-brain text-xs"></i>
                    </div>
                    <h3 className="text-lg font-bold">AI Search</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    Our system uses advanced AI to find post offices in even the most remote parts of India. Just type any village name!
                  </p>
                </div>
                <AdPlaceholder slot={AD_SLOTS.HOME_SIDEBAR} format="rectangle" />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const StatePage = () => {
  const { stateName } = useParams();
  const [results, setResults] = useState<PincodeInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    getPincodesByState(stateName || '')
      .then(setResults)
      .finally(() => setLoading(false));
  }, [stateName]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6 font-medium">
          <i className="fas fa-arrow-left"></i> Home
        </Link>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Pincodes in {stateName}</h1>
        <p className="text-gray-500">Major postal hubs and offices across {stateName}.</p>
      </div>
      
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((item, idx) => (
            <PincodeCard 
              key={`${item.pincode}-${idx}`} 
              info={item} 
              onClick={(info) => navigate(`/pincode/${info.pincode}`)}
            />
          ))}
        </div>
      )}
      
      <AdPlaceholder slot={AD_SLOTS.DETAILS_BOTTOM} format="horizontal" className="mt-12" />
    </div>
  );
};

const PincodeDetailsPage = () => {
  const { pincode } = useParams();
  const [data, setData] = useState<PincodeInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (pincode) {
      setLoading(true);
      searchPincodes(pincode)
        .then(setData)
        .finally(() => setLoading(false));
    }
  }, [pincode]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6 font-medium">
          <i className="fas fa-arrow-left"></i> Back to Search
        </Link>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Pincode {pincode}</h1>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Office Name</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">District</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">State</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {data.map((item, idx) => (
                      <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
                        <td className="px-6 py-4 font-bold text-gray-800">{item.officeName}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{item.district}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{item.state}</td>
                        <td className="px-6 py-4">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                            item.deliveryStatus.toLowerCase().includes('delivery') 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {item.deliveryStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {data.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-6 py-12 text-center text-gray-400">Information currently unavailable for this code.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            <AdPlaceholder slot={AD_SLOTS.DETAILS_BOTTOM} format="horizontal" />
          </div>

          <div className="space-y-8">
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <i className="fas fa-circle-info text-blue-600"></i>
                Postal Overview
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-gray-50">
                  <span className="text-gray-500 text-sm">Taluk</span>
                  <span className="text-sm font-bold">{data[0]?.taluk || 'N/A'}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-50">
                  <span className="text-gray-500 text-sm">District</span>
                  <span className="text-sm font-bold">{data[0]?.district || 'N/A'}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-500 text-sm">Division</span>
                  <span className="text-sm font-bold">{data[0]?.division || 'N/A'}</span>
                </div>
              </div>
            </div>
            <AdPlaceholder slot={AD_SLOTS.DETAILS_SIDEBAR} format="vertical" />
          </div>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/pincode/:pincode" element={<PincodeDetailsPage />} />
            <Route path="/state/:stateName" element={<StatePage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
