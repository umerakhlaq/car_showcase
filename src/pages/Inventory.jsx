import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import CarCard from '../components/CarCard'
import SearchBar from '../components/SearchBar'
import Loading from '../components/Loading'

const API_URL = 'https://my-api-port-3000.up.railway.app/Cars'

const Inventory = () => {
  const [cars, setCars] = useState([])
  const [filteredCars, setFilteredCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    brand: '',
    year: '',
    priceRange: '',
    transmission: ''
  })

  useEffect(() => {
    fetchCars()
  }, [])

  useEffect(() => {
    filterCars()
  }, [searchTerm, filters, cars])

  const fetchCars = async () => {
    try {
      setLoading(true)
      const response = await axios.get(API_URL)
      setCars(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to fetch cars data. Please try again later.')
      console.error('Error fetching cars:', err)
    } finally {
      setLoading(false)
    }
  }

  const filterCars = () => {
    let filtered = cars.filter(car => {
      const matchesSearch = !searchTerm || 
        car.make?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.model?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.year?.toString().includes(searchTerm)

      const matchesBrand = !filters.brand || car.make === filters.brand
      const matchesYear = !filters.year || car.year?.toString() === filters.year
      const matchesTransmission = !filters.transmission || car.transmission === filters.transmission
      
      let matchesPrice = true
      if (filters.priceRange) {
        const [min, max] = filters.priceRange.split('-').map(Number)
        matchesPrice = car.price >= min && car.price <= max
      }

      return matchesSearch && matchesBrand && matchesYear && matchesTransmission && matchesPrice
    })
    setFilteredCars(filtered)
  }

  const uniqueBrands = [...new Set(cars.map(car => car.make).filter(Boolean))]
  const uniqueYears = [...new Set(cars.map(car => car.year).filter(Boolean))].sort((a, b) => b - a)

  if (loading) return <Loading />
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops! Something went wrong</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
              onClick={fetchCars}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Inventory</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Explore our complete collection of premium vehicles. Find your perfect match from our carefully curated inventory.
          </p>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} cars={cars} />
            </div>
            
            {/* Brand Filter */}
            <select
              value={filters.brand}
              onChange={(e) => setFilters(prev => ({ ...prev, brand: e.target.value }))}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Brands</option>
              {uniqueBrands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>

            {/* Year Filter */}
            <select
              value={filters.year}
              onChange={(e) => setFilters(prev => ({ ...prev, year: e.target.value }))}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Years</option>
              {uniqueYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>

            {/* Price Range */}
            <select
              value={filters.priceRange}
              onChange={(e) => setFilters(prev => ({ ...prev, priceRange: e.target.value }))}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Any Price</option>
              <option value="0-10000">Under $10,000</option>
              <option value="10000-25000">$10,000 - $25,000</option>
              <option value="25000-50000">$25,000 - $50,000</option>
              <option value="50000-100000">$50,000 - $100,000</option>
              <option value="100000-9999999">Over $100,000</option>
            </select>
          </div>

          {/* Active Filters */}
          <div className="flex flex-wrap gap-2 mt-4">
            {Object.entries(filters).map(([key, value]) => 
              value && (
                <span key={key} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center">
                  {key}: {value}
                  <button
                    onClick={() => setFilters(prev => ({ ...prev, [key]: '' }))}
                    className="ml-2 hover:text-blue-600"
                  >
                    ×
                  </button>
                </span>
              )
            )}
            {(searchTerm || Object.values(filters).some(Boolean)) && (
              <button
                onClick={() => {
                  setSearchTerm('')
                  setFilters({ brand: '', year: '', priceRange: '', transmission: '' })
                }}
                className="text-gray-600 hover:text-gray-800 text-sm underline"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Available Cars ({filteredCars.length})
          </h2>
          <div className="text-gray-600">
            Showing {filteredCars.length} of {cars.length} vehicles
          </div>
        </div>

        {/* Cars Grid */}
        {filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {filteredCars.map((car, index) => (
              <CarCard key={car.id || index} car={car} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">No cars found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your filters or search terms</p>
            <button
              onClick={() => {
                setSearchTerm('')
                setFilters({ brand: '', year: '', priceRange: '', transmission: '' })
              }}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
            >
              Show All Cars
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

export default Inventory