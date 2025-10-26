import React, { useState, useEffect } from 'react'
import axios from 'axios'
import CarCard from '../components/CarCard'
import SearchBar from '../components/SearchBar'
import Loading from '../components/Loading'
import Footer from '../components/Footer'

const API_URL = 'https://my-api-port-3000.up.railway.app/Cars'

const Home = () => {
  const [cars, setCars] = useState([])
  const [filteredCars, setFilteredCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchCars()
  }, [])

  useEffect(() => {
    const filtered = cars.filter(car =>
      car.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.year?.toString().includes(searchTerm) ||
      car.color?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredCars(filtered)
  }, [searchTerm, cars])

  const fetchCars = async () => {
    try {
      setLoading(true)
      const response = await axios.get(API_URL)
      setCars(response.data)
      setFilteredCars(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to fetch cars data. Please try again later.')
      console.error('Error fetching cars:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loading />
  }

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
      {/* <Header /> */}
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Discover Your Dream
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600"> Car</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Explore our premium collection of luxury and performance vehicles. Find the perfect car that matches your style and needs.
          </p>
        </div>

        {/* Search Section */}
        <div className="max-w-2xl mx-auto mb-12 animate-slide-up">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <div className="text-center mt-4">
            <span className="text-gray-600 bg-white px-4 py-2 rounded-full shadow-sm">
              Showing {filteredCars.length} of {cars.length} cars
            </span>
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
          <div className="text-center py-16 animate-fade-in">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">No cars found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search terms or browse all cars</p>
            <button
              onClick={() => setSearchTerm('')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
            >
              Show All Cars
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Home