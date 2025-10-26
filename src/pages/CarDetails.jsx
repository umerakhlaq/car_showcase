import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Loading from '../components/Loading'

const API_URL = 'https://my-api-port-3000.up.railway.app/Cars'

const CarDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [car, setCar] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [activeImage, setActiveImage] = useState(0)
    const [showContactForm, setShowContactForm] = useState(false)
    const [contactFormData, setContactFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        message: ''
    })

    useEffect(() => {
        fetchCar()
    }, [id])

    const fetchCar = async () => {
        try {
            setLoading(true)
            const response = await axios.get(API_URL)
            const cars = response.data

            console.log('All Cars:', cars) // Debugging ke liye
            console.log('Looking for ID:', id) // Debugging ke liye

            // Different ways to find car
            let foundCar = cars.find(c => c.id === parseInt(id)) ||
                cars.find(c => c.id === id) ||
                cars.find(c => c._id === id) ||
                cars[0] // Fallback to first car

            console.log('Found Car:', foundCar) // Debugging ke liye

            setCar(foundCar)
            setError(null)
        } catch (err) {
            setError('Failed to fetch car details.')
            console.error('Error fetching car:', err)
        } finally {
            setLoading(false)
        }
    }

    const handleContactSubmit = (e) => {
        e.preventDefault()
        // Yahan aap API call kar sakte hain
        console.log('Contact form submitted:', contactFormData)
        alert('Thank you! We will contact you soon to schedule your test drive.')
        setShowContactForm(false)
        setContactFormData({ name: '', email: '', phone: '', date: '', message: '' })
    }

    const handleInputChange = (e) => {
        setContactFormData({
            ...contactFormData,
            [e.target.name]: e.target.value
        })
    }


    const carImages = [
        car?.image || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    ]

    const features = [
        { icon: '🔑', label: 'Keyless Entry', value: 'Yes' },
        { icon: '🎵', label: 'Premium Audio', value: 'Bose Sound System' },
        { icon: '🧊', label: 'Climate Control', value: 'Dual Zone' },
        { icon: '📱', label: 'Apple CarPlay', value: 'Wireless' },
        { icon: '📶', label: 'Android Auto', value: 'Wireless' },
        { icon: '🛡️', label: 'Safety Features', value: '5-Star Rating' }
    ]

    if (loading) return <Loading />
    if (error || !car) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Car Not Found</h2>
                        <p className="text-gray-600 mb-6">{error || 'The requested car could not be found.'}</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => navigate('/inventory')}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
                            >
                                Back to Inventory
                            </button>
                            <button
                                onClick={() => navigate('/')}
                                className="border border-gray-300 hover:border-indigo-600 text-gray-700 hover:text-indigo-600 font-semibold py-3 px-6 rounded-lg transition duration-300"
                            >
                                Go Home
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Breadcrumb */}
            <div className="container mx-auto px-4 py-6">
                <nav className="flex items-center space-x-2 text-sm text-gray-600">
                    <Link to="/" className="hover:text-blue-600 transition duration-300">Home</Link>
                    <span>›</span>
                    <Link to="/inventory" className="hover:text-blue-600 transition duration-300">Inventory</Link>
                    <span>›</span>
                    <span className="text-gray-900 font-medium">{car.make} {car.model}</span>
                </nav>
            </div>

            <div className="container mx-auto px-4 pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        {/* Main Image */}
                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                            <img
                                src={carImages[activeImage]}
                                alt={`${car.make} ${car.model}`}
                                className="w-full h-96 object-cover transition duration-500"
                            />
                        </div>

                        {/* Thumbnail Images */}
                        <div className="grid grid-cols-4 gap-4">
                            {carImages.map((image, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveImage(index)}
                                    className={`bg-white rounded-xl shadow-md overflow-hidden border-2 transition duration-300 ${activeImage === index ? 'border-blue-500' : 'border-transparent hover:border-blue-300'
                                        }`}
                                >
                                    <img
                                        src={image}
                                        alt={`${car.make} ${car.model} view ${index + 1}`}
                                        className="w-full h-20 object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Car Details */}
                    <div className="space-y-6">
                        {/* Header */}
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h1 className="text-4xl font-bold text-gray-900">
                                    {car.brand} {car.model}
                                </h1>
                                <span className="bg-blue-100 text-blue-800 font-semibold px-4 py-2 rounded-full">
                                    {car.year || '2023'}
                                </span>
                            </div>
                            <p className="text-xl text-gray-600 mb-2">{car.trim || 'Premium Edition'}</p>
                            {car.price && (
                                <div className="text-3xl font-bold text-blue-600 mb-4">
                                    ${car.price.toLocaleString()}
                                </div>
                            )}
                        </div>

                        {/* Key Specifications */}
                        <div className="bg-white rounded-2xl shadow-lg p-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Key Specifications</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {car.mileage && (
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-600">Mileage</span>
                                        <span className="font-semibold text-gray-800">{car.mileage.toLocaleString()} miles</span>
                                    </div>
                                )}
                                {car.transmission && (
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-600">Transmission</span>
                                        <span className="font-semibold text-gray-800">{car.transmission}</span>
                                    </div>
                                )}
                                {car.color && (
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-600">Color</span>
                                        <span className="font-semibold text-gray-800 capitalize">{car.color}</span>
                                    </div>
                                )}
                                {car.fuelType && (
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-600">Fuel Type</span>
                                        <span className="font-semibold text-gray-800">{car.fuelType}</span>
                                    </div>
                                )}
                                {car.engine && (
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-600">Engine</span>
                                        <span className="font-semibold text-gray-800">{car.engine}</span>
                                    </div>
                                )}
                                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                    <span className="text-gray-600">Condition</span>
                                    <span className="font-semibold text-green-600">Excellent</span>
                                </div>
                            </div>
                        </div>

                        {/* Features */}
                        <div className="bg-white rounded-2xl shadow-lg p-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Features & Amenities</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-center space-x-3">
                                        <span className="text-2xl">{feature.icon}</span>
                                        <div>
                                            <div className="font-medium text-gray-800">{feature.label}</div>
                                            <div className="text-sm text-gray-600">{feature.value}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Description */}
                        {car.description && (
                            <div className="bg-white rounded-2xl shadow-lg p-6">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">Description</h2>
                                <p className="text-gray-600 leading-relaxed">{car.description}</p>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => setShowContactForm(true)}
                                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-300 transform hover:scale-105 shadow-lg text-sm"
                            >
                                Schedule Test Drive
                            </button>
                            <button
                                onClick={() => navigate('/contact')}
                                className="flex-1 border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-4 px-6 rounded-lg transition duration-300"
                            >
                                Request More Info
                            </button>
                            <button className="flex-1 border-2 border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600 font-semibold py-4 px-6 rounded-lg transition duration-300">
                                Save to Favorites
                            </button>
                        </div>
                    </div>
                </div>

                {/* Quick Contact Form Modal */}
                {showContactForm && (

                    < div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
                        <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl w-full h-230 max-w-lg mx-auto transform transition-all duration-300">
                            {/* Header with Gradient */}
                            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-t-3xl p-6 text-white">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold">Schedule Test Drive</h3>
                                            <p className="text-blue-100 text-sm opacity-90">
                                                {car.make} {car.model}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setShowContactForm(false)}
                                        className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition duration-300"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Body */}
                            <div className="p-6">
                                <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6 bg-blue-50 rounded-lg p-3">
                                    <svg className="w-4 h-4 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>We'll contact you within 24 hours to confirm your test drive</span>
                                </div>

                                <form onSubmit={handleContactSubmit} className="space-y-4">
                                    {/* Name Field */}
                                    <div className="group">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                            </div>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                value={contactFormData.name}
                                                onChange={handleInputChange}
                                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                    </div>

                                    {/* Email Field */}
                                    <div className="group">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                value={contactFormData.email}
                                                onChange={handleInputChange}
                                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                    </div>

                                    {/* Phone Field */}
                                    <div className="group">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                </svg>
                                            </div>
                                            <input
                                                type="tel"
                                                name="phone"
                                                required
                                                value={contactFormData.phone}
                                                onChange={handleInputChange}
                                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300"
                                                placeholder="+1 (555) 123-4567"
                                            />
                                        </div>
                                    </div>

                                    {/* Date & Time Field */}
                                    <div className="group">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Date & Time</label>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                </div>
                                                <input
                                                    type="date"
                                                    name="date"
                                                    value={contactFormData.date}
                                                    onChange={handleInputChange}
                                                    className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300"
                                                />
                                            </div>
                                            <select
                                                name="time"
                                                value={contactFormData.time}
                                                onChange={handleInputChange}
                                                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300"
                                            >
                                                <option value="">Select Time</option>
                                                <option value="09:00">9:00 AM</option>
                                                <option value="10:00">10:00 AM</option>
                                                <option value="11:00">11:00 AM</option>
                                                <option value="12:00">12:00 PM</option>
                                                <option value="14:00">2:00 PM</option>
                                                <option value="15:00">3:00 PM</option>
                                                <option value="16:00">4:00 PM</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Message Field */}
                                    <div className="group">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Additional Notes</label>
                                        <div className="relative">
                                            <div className="absolute top-3 left-3 pointer-events-none">
                                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                                                </svg>
                                            </div>
                                            <textarea
                                                name="message"
                                                value={contactFormData.message}
                                                onChange={handleInputChange}
                                                rows="3"
                                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300 resize-none"
                                                placeholder="Any specific requirements or questions..."
                                            />
                                        </div>
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105 shadow-lg mt-4"
                                    >
                                        Schedule Test Drive
                                    </button>

                                    {/* Privacy Note */}
                                    <p className="text-xs text-gray-500 text-center pt-3">
                                        By submitting, you agree to our{" "}
                                        <a href="#" className="text-blue-600 hover:text-blue-700 underline transition duration-300">
                                            privacy policy
                                        </a>
                                        {" "}and{" "}
                                        <a href="#" className="text-blue-600 hover:text-blue-700 underline transition duration-300">
                                            terms of service
                                        </a>
                                    </p>
                                </form>
                            </div>
                        </div>
                    </div>

                )}

                {/* Similar Cars Section */}
                <div className="mt-16">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-bold text-gray-800">Similar Vehicles</h2>
                        <Link
                            to="/inventory"
                            className="text-blue-600 hover:text-blue-700 font-semibold transition duration-300"
                        >
                            View All Inventory →
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Similar cars ke liye placeholder cards */}
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover">
                                <div className="h-48 bg-gray-200 flex items-center justify-center">
                                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                                    </svg>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Similar {car.brand}</h3>
                                    <p className="text-gray-600 mb-4">Explore more options from {car.brand}</p>
                                    <Link
                                        to="/inventory"
                                        className="text-blue-600 hover:text-blue-700 font-medium transition duration-300"
                                    >
                                        View Details →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div >
    )
}

export default CarDetails