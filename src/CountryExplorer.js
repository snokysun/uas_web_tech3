import React, { useState, useEffect, useCallback } from 'react';
import { Search, Globe, Users, MapPin, DollarSign, ArrowLeft } from 'lucide-react';

// =================== MODEL ===================
class CountryModel {
  constructor() {
    this.baseUrl = 'https://restcountries.com/v3.1';
  }

  async getAllCountries() {
    try {
      const response = await fetch(`${this.baseUrl}/all`);
      if (!response.ok) throw new Error('Failed to fetch');
      return await response.json();
    } catch (error) {
      throw new Error('Failed to fetch countries');
    }
  }

  async searchCountries(query) {
    try {
      const response = await fetch(`${this.baseUrl}/name/${query}`);
      if (!response.ok) throw new Error('Failed to fetch');
      return await response.json();
    } catch (error) {
      throw new Error('No countries found');
    }
  }

  async getCountryByCode(code) {
    try {
      const response = await fetch(`${this.baseUrl}/alpha/${code}`);
      if (!response.ok) throw new Error('Failed to fetch');
      return await response.json();
    } catch (error) {
      throw new Error('Failed to fetch country details');
    }
  }

  filterCountries(countries, filters) {
    let filtered = [...countries];

    if (filters.region && filters.region !== 'all') {
      filtered = filtered.filter(
        (country) => country.region && country.region.toLowerCase() === filters.region.toLowerCase()
      );
    }

    if (filters.sortBy === 'name') {
      filtered.sort((a, b) => a.name.common.localeCompare(b.name.common));
    } else if (filters.sortBy === 'population') {
      filtered.sort((a, b) => b.population - a.population);
    }

    return filtered;
  }
}

// =================== COUNTRY DETAIL COMPONENT ===================
const CountryDetail = ({ countryCode, onBack }) => {
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountryDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setCountry(data[0]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCountryDetails();
  }, [countryCode]);

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', gap: '1rem' }}>
        <div style={{ width: '48px', height: '48px', border: '4px solid #e5e7eb', borderTop: '4px solid #4f46e5', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Loading country details...</p>
      </div>
    );
  }

  if (error || !country) {
    return (
      <div style={{ padding: '2rem' }}>
        <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', marginBottom: '1rem' }}>
          <ArrowLeft size={16} />
          Back to Countries
        </button>
        <div style={{ padding: '2rem', backgroundColor: '#fef2f2', borderRadius: '0.5rem', border: '1px solid #fecaca' }}>
          <p style={{ color: '#dc2626' }}>{error || 'Country not found'}</p>
        </div>
      </div>
    );
  }

  const languages = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
  const currencies = country.currencies ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol})`).join(', ') : 'N/A';

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', marginBottom: '2rem', fontSize: '0.875rem', fontWeight: '500', transition: 'background-color 0.2s' }} onMouseOver={(e) => e.target.style.backgroundColor = '#4338ca'} onMouseOut={(e) => e.target.style.backgroundColor = '#4f46e5'}>
        <ArrowLeft size={16} />
        Back to Countries
      </button>
      
      <div style={{ backgroundColor: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', overflow: 'hidden' }}>
        <div style={{ padding: '2rem', borderBottom: '1px solid #e5e7eb' }}>
          <img src={country.flags.svg} alt={`Flag of ${country.name.common}`} style={{ width: '100%', maxWidth: '400px', height: 'auto', borderRadius: '0.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
        </div>
        
        <div style={{ padding: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: '700', color: '#111827', marginBottom: '2rem' }}>
            {country.name.common}
          </h1>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div>
              <DetailItem label="Official Name:" value={country.name.official} />
              <DetailItem label="Capital:" value={country.capital?.[0] || 'N/A'} />
              <DetailItem label="Region:" value={country.region} />
              <DetailItem label="Subregion:" value={country.subregion || 'N/A'} />
              <DetailItem label="Population:" value={country.population.toLocaleString()} />
            </div>
            
            <div>
              <DetailItem label="Area:" value={`${country.area.toLocaleString()} km²`} />
              <DetailItem label="Languages:" value={languages} />
              <DetailItem label="Currencies:" value={currencies} />
              <DetailItem label="Timezones:" value={country.timezones?.join(', ') || 'N/A'} />
            </div>
          </div>
          
          {country.borders && (
            <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid #e5e7eb' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '1rem' }}>Border Countries:</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {country.borders.map(border => (
                  <span key={border} style={{ padding: '0.5rem 1rem', backgroundColor: '#f3f4f6', borderRadius: '0.375rem', fontSize: '0.875rem', color: '#374151', fontWeight: '500' }}>{border}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const DetailItem = ({ label, value }) => (
  <div style={{ marginBottom: '1rem' }}>
    <span style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#6b7280', marginBottom: '0.25rem' }}>{label}</span>
    <span style={{ display: 'block', fontSize: '1rem', color: '#111827' }}>{value}</span>
  </div>
);

// =================== MAIN COUNTRY EXPLORER COMPONENT ===================
const CountryExplorer = () => {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ region: 'all', sortBy: 'name' });
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [model] = useState(() => new CountryModel());

  const applyFilters = useCallback((countriesToFilter, currentFilters) => {
    const filtered = model.filterCountries(countriesToFilter, currentFilters);
    setFilteredCountries(filtered);
  }, [model]);

  const loadAllCountries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const countriesData = await model.getAllCountries();
      setCountries(countriesData);
      applyFilters(countriesData, filters);
    } catch (err) {
      setError('Failed to load countries. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [model, applyFilters, filters]);

  const searchCountries = useCallback(async (query) => {
    if (!query.trim()) {
      loadAllCountries();
      return;
    }

    setLoading(true);
    setError(null);
    try {
      let countriesData = await model.searchCountries(query);
      countriesData = countriesData.filter((country) =>
        country.name.common.toLowerCase().includes(query.toLowerCase())
      );
      
      if (countriesData.length === 0) throw new Error('No countries found');
      
      setCountries(countriesData);
      applyFilters(countriesData, filters);
    } catch (err) {
      setError(`No countries found matching "${query}"`);
      setCountries([]);
      setFilteredCountries([]);
    } finally {
      setLoading(false);
    }
  }, [model, applyFilters, filters, loadAllCountries]);

  useEffect(() => {
    loadAllCountries();
  }, []);

  useEffect(() => {
    if (countries.length > 0) {
      applyFilters(countries, filters);
    }
  }, [filters, countries, applyFilters]);

  const handleSearch = () => {
    searchCountries(searchQuery);
  };

  const handleSearchInput = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value === '') {
      loadAllCountries();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleRegionChange = (region) => {
    setFilters(prev => ({ ...prev, region }));
  };

  const handleSortChange = (sortBy) => {
    setFilters(prev => ({ ...prev, sortBy }));
  };

  const resetFilters = () => {
    setFilters({ region: 'all', sortBy: 'name' });
  };

  if (selectedCountry) {
    return <CountryDetail countryCode={selectedCountry} onBack={() => setSelectedCountry(null)} />;
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
      
      {/* Header */}
      <header style={{ backgroundColor: 'white', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.5rem 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Globe size={32} color="#4f46e5" />
            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#111827', margin: 0 }}>Country Explorer</h1>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>Discover countries around the world</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem' }}>
        {/* Search and Filters */}
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)', marginBottom: '2rem' }}>
          {/* Search Bar */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div style={{ flex: 1, position: 'relative' }}>
                <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchInput}
                  onKeyPress={handleKeyPress}
                  placeholder="Search for a country..."
                  style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', fontSize: '1rem', outline: 'none' }}
                />
              </div>
              <button onClick={handleSearch} style={{ padding: '0.75rem 1.5rem', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '500', fontSize: '1rem', transition: 'background-color 0.2s' }} onMouseOver={(e) => e.target.style.backgroundColor = '#4338ca'} onMouseOut={(e) => e.target.style.backgroundColor = '#4f46e5'}>
                Search
              </button>
            </div>
          </div>

          {/* Filters */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>Region</label>
              <select value={filters.region} onChange={(e) => handleRegionChange(e.target.value)} style={{ width: '100%', padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', fontSize: '0.875rem', outline: 'none' }}>
                <option value="all">All Regions</option>
                <option value="africa">Africa</option>
                <option value="americas">Americas</option>
                <option value="asia">Asia</option>
                <option value="europe">Europe</option>
                <option value="oceania">Oceania</option>
              </select>
            </div>
            
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>Sort By</label>
              <select value={filters.sortBy} onChange={(e) => handleSortChange(e.target.value)} style={{ width: '100%', padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', fontSize: '0.875rem', outline: 'none' }}>
                <option value="name">Name (A-Z)</option>
                <option value="population">Population (High to Low)</option>
              </select>
            </div>
          </div>

          <button onClick={resetFilters} style={{ padding: '0.5rem 1rem', backgroundColor: '#f3f4f6', color: '#374151', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '500', transition: 'background-color 0.2s' }} onMouseOver={(e) => e.target.style.backgroundColor = '#e5e7eb'} onMouseOut={(e) => e.target.style.backgroundColor = '#f3f4f6'}>
            Reset Filters
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', border: '4px solid #e5e7eb', borderTop: '4px solid #4f46e5', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Loading countries...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div style={{ padding: '1.5rem', backgroundColor: '#fef2f2', borderRadius: '0.5rem', border: '1px solid #fecaca', marginBottom: '1.5rem' }}>
            <p style={{ color: '#dc2626', textAlign: 'center', margin: 0 }}>{error}</p>
          </div>
        )}

        {/* Results Count */}
        {!loading && !error && (
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
              Showing <span style={{ fontWeight: '600' }}>{filteredCountries.length}</span> countries
            </p>
          </div>
        )}

        {/* Country Cards */}
        {!loading && !error && filteredCountries.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {filteredCountries.map((country) => (
              <div
                key={country.cca3}
                onClick={() => setSelectedCountry(country.cca3)}
                style={{ backgroundColor: 'white', borderRadius: '0.75rem', overflow: 'hidden', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)';
                }}
              >
                <img src={country.flags.svg} alt={`Flag of ${country.name.common}`} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                <div style={{ padding: '1.25rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '1rem' }}>
                    {country.name.common}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <CountryDetailRow icon={<MapPin size={16} />} label="Region:" value={`${country.region}${country.subregion ? ` (${country.subregion})` : ''}`} />
                    <CountryDetailRow icon={<Users size={16} />} label="Population:" value={country.population.toLocaleString()} />
                    <CountryDetailRow icon={<Globe size={16} />} label="Capital:" value={country.capital?.[0] || 'N/A'} />
                    <CountryDetailRow icon={<DollarSign size={16} />} label="Currency:" value={country.currencies ? Object.values(country.currencies)[0]?.name : 'N/A'} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && !error && filteredCountries.length === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', gap: '1rem' }}>
            <Globe size={64} color="#d1d5db" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#374151', margin: 0 }}>No countries found</h3>
            <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>Try adjusting your search or filters</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{ backgroundColor: 'white', borderTop: '1px solid #e5e7eb', marginTop: '3rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.5rem 2rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
            Powered by REST Countries API | Built with React Hooks & MVP Architecture
          </p>
        </div>
      </footer>
    </div>
  );
};

const CountryDetailRow = ({ icon, label, value }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
    <div style={{ color: '#4f46e5', marginTop: '2px', flexShrink: 0 }}>{icon}</div>
    <span style={{ fontSize: '0.875rem', color: '#374151' }}>
      <span style={{ fontWeight: '500' }}>{label}</span> {value}
    </span>
  </div>
);

export default CountryExplorer;