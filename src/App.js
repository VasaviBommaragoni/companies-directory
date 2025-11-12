import React, { useState, useEffect } from 'react';
import { Search, Building2, MapPin, Briefcase, ChevronLeft, ChevronRight } from 'lucide-react';

// Mock company data - In real app, this would come from an API
const mockCompanies = [
  { id: 1, name: "Tech Innovations Inc", location: "San Francisco, CA", industry: "Technology", employees: 250, founded: 2015 },
  { id: 2, name: "Green Energy Solutions", location: "Austin, TX", industry: "Energy", employees: 180, founded: 2018 },
  { id: 3, name: "Digital Marketing Pro", location: "New York, NY", industry: "Marketing", employees: 95, founded: 2019 },
  { id: 4, name: "HealthCare Plus", location: "Boston, MA", industry: "Healthcare", employees: 420, founded: 2012 },
  { id: 5, name: "Finance Wizards", location: "Chicago, IL", industry: "Finance", employees: 310, founded: 2014 },
  { id: 6, name: "EduTech Learning", location: "Seattle, WA", industry: "Education", employees: 150, founded: 2017 },
  { id: 7, name: "Food Delivery Express", location: "Los Angeles, CA", industry: "Food & Beverage", employees: 280, founded: 2016 },
  { id: 8, name: "Auto Parts Direct", location: "Detroit, MI", industry: "Automotive", employees: 200, founded: 2013 },
  { id: 9, name: "Cloud Services Co", location: "San Francisco, CA", industry: "Technology", employees: 340, founded: 2015 },
  { id: 10, name: "Retail Giants", location: "Dallas, TX", industry: "Retail", employees: 520, founded: 2010 },
  { id: 11, name: "Construction Masters", location: "Phoenix, AZ", industry: "Construction", employees: 175, founded: 2011 },
  { id: 12, name: "Legal Advisory Group", location: "New York, NY", industry: "Legal", employees: 85, founded: 2019 },
  { id: 13, name: "Media Production House", location: "Los Angeles, CA", industry: "Media", employees: 120, founded: 2016 },
  { id: 14, name: "Agriculture Innovations", location: "Des Moines, IA", industry: "Agriculture", employees: 95, founded: 2018 },
  { id: 15, name: "Travel Booking Hub", location: "Miami, FL", industry: "Travel", employees: 140, founded: 2017 }
];

function App() {
  // State management - storing our application data
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const companiesPerPage = 6;

  // Simulate API call when component loads
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // In real app, you would fetch from API:
        // const response = await fetch('YOUR_API_URL/companies');
        // const data = await response.json();
        
        setCompanies(mockCompanies);
        setFilteredCompanies(mockCompanies);
        setLoading(false);
      } catch (err) {
        setError('Failed to load companies. Please try again.');
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  // Apply filters whenever search term, industry, or location changes
  useEffect(() => {
    let result = [...companies];

    // Filter by search term (company name)
    if (searchTerm) {
      result = result.filter(company =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by industry
    if (selectedIndustry !== 'All') {
      result = result.filter(company => company.industry === selectedIndustry);
    }

    // Filter by location
    if (selectedLocation !== 'All') {
      result = result.filter(company => company.location === selectedLocation);
    }

    // Sort companies
    result.sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'employees') {
        return b.employees - a.employees;
      } else if (sortBy === 'founded') {
        return b.founded - a.founded;
      }
      return 0;
    });

    setFilteredCompanies(result);
    setCurrentPage(1); // Reset to first page when filters change
  }, [searchTerm, selectedIndustry, selectedLocation, sortBy, companies]);

  // Get unique industries and locations for dropdown filters
  const industries = ['All', ...new Set(companies.map(c => c.industry))];
  const locations = ['All', ...new Set(companies.map(c => c.location))];

  // Pagination logic
  const indexOfLastCompany = currentPage * companiesPerPage;
  const indexOfFirstCompany = indexOfLastCompany - companiesPerPage;
  const currentCompanies = filteredCompanies.slice(indexOfFirstCompany, indexOfLastCompany);
  const totalPages = Math.ceil(filteredCompanies.length / companiesPerPage);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 text-lg">Loading companies...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg text-center">
          <p className="text-red-600 text-xl mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Building2 className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">Companies Directory</h1>
          </div>
          <p className="text-gray-600 mt-2">Browse and filter through our company database</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Filters</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search Box */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Company
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Industry Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Industry
              </label>
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {industries.map(industry => (
                  <option key={industry} value={industry}>{industry}</option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="name">Name (A-Z)</option>
                <option value="employees">Employees (High to Low)</option>
                <option value="founded">Year Founded (Newest First)</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredCompanies.length} {filteredCompanies.length === 1 ? 'company' : 'companies'}
          </div>
        </div>

        {/* Companies Grid */}
        {currentCompanies.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No companies found</h3>
            <p className="text-gray-500">Try adjusting your filters to see more results</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentCompanies.map(company => (
                <div key={company.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-indigo-100 p-3 rounded-lg">
                      <Building2 className="w-6 h-6 text-indigo-600" />
                    </div>
                    <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
                      Active
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{company.name}</h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-2 text-indigo-600" />
                      <span className="text-sm">{company.location}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Briefcase className="w-4 h-4 mr-2 text-indigo-600" />
                      <span className="text-sm">{company.industry}</span>
                    </div>
                  </div>

                  <div className="border-t pt-4 flex justify-between text-sm">
                    <div>
                      <p className="text-gray-500">Employees</p>
                      <p className="font-semibold text-gray-800">{company.employees}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Founded</p>
                      <p className="font-semibold text-gray-800">{company.founded}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex gap-2">
                  {[...Array(totalPages)].map((_, index) => (
                    <button
                      key={index + 1}
                      onClick={() => setCurrentPage(index + 1)}
                      className={`px-4 py-2 rounded-lg font-medium ${
                        currentPage === index + 1
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;