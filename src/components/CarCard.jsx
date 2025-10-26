// import React, { useState } from 'react'

// const CarCard = ({ car, index }) => {
//   const [imageError, setImageError] = useState(false)
  
//   const defaultImage = 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'

//   const getRandomColor = () => {
//     const colors = ['bg-blue-500', 'bg-red-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500']
//     return colors[Math.floor(Math.random() * colors.length)]
//   }

//   return (
//     <div 
//       className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover animate-fade-in"
//       style={{ animationDelay: `${index * 0.1}s` }}
//     >
//       {/* Car Image */}
//       <div className="relative h-48 overflow-hidden">
//         <img
//           src={car.image && !imageError ? car.image : defaultImage}
//           alt={`${car.make} ${car.model}`}
//           onError={() => setImageError(true)}
//           className="w-full h-full object-cover transition duration-500 hover:scale-110"
//         />
//         <div className="absolute top-4 right-4">
//           <span className="bg-white/90 backdrop-blur-sm text-gray-800 font-semibold px-3 py-1 rounded-full text-sm shadow-lg">
//             {car.year || '2023'}
//           </span>
//         </div>
//         <div className="absolute top-4 left-4">
//           <span className={`${getRandomColor()} text-white font-semibold px-3 py-1 rounded-full text-sm shadow-lg`}>
//             {car.fuelType || 'Petrol'}
//           </span>
//         </div>
//       </div>

//       {/* Car Info */}
//       <div className="p-6">
//         <div className="flex items-start justify-between mb-3">
//           <div>
//             <h3 className="text-xl font-bold text-gray-900 mb-1">
//               {car.brand || 'Car'} {car.model || 'Model'}
//             </h3>
//             <p className="text-gray-500 text-sm">{car.trim || 'Premium Edition'}</p>
//           </div>
//           {car.price && (
//             <div className="text-right">
//               <p className="text-2xl font-bold text-blue-600">${car.price.toLocaleString()}</p>
//               <p className="text-gray-500 text-sm">Starting Price</p>
//             </div>
//           )}
//         </div>

//         {/* Specifications */}
//         <div className="grid grid-cols-2 gap-3 mb-4">
//           {car.mileage && (
//             <div className="flex items-center space-x-2">
//               <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//               </svg>
//               <span className="text-sm text-gray-600">{car.mileage.toLocaleString()} miles</span>
//             </div>
//           )}
          
//           {car.transmission && (
//             <div className="flex items-center space-x-2">
//               <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
//               </svg>
//               <span className="text-sm text-gray-600">{car.transmission}</span>
//             </div>
//           )}
          
//           {car.color && (
//             <div className="flex items-center space-x-2">
//               <div className="w-4 h-4 rounded-full border border-gray-300" style={{ backgroundColor: car.color.toLowerCase() }}></div>
//               <span className="text-sm text-gray-600 capitalize">{car.color}</span>
//             </div>
//           )}
          
//           {car.engine && (
//             <div className="flex items-center space-x-2">
//               <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//               </svg>
//               <span className="text-sm text-gray-600">{car.engine}</span>
//             </div>
//           )}
//         </div>

//         {car.description && (
//           <p className="text-gray-600 text-sm mb-4 line-clamp-2">{car.description}</p>
//         )}

//         {/* Action Buttons */}
//         <div className="flex space-x-3">
//           <button className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-105 text-sm">
//             View Details
//           </button>
//           <button className="flex-1 border border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 font-semibold py-3 px-4 rounded-lg transition duration-300 text-sm">
//             Save
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default CarCard














import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const CarCard = ({ car, index }) => {
  const [imageError, setImageError] = useState(false)
  
  const defaultImage = 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'

  const getRandomColor = () => {
    const colors = ['bg-blue-500', 'bg-red-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500']
    return colors[Math.floor(Math.random() * colors.length)]
  }

  // Car ID generate karna agar nahi hai
  const carId = car.id || car._id || `car-${index}`

  return (
    <div 
      className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover animate-fade-in"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Car Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={car.image && !imageError ? car.image : defaultImage}
          alt={`${car.brand} ${car.model}`}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover transition duration-500 hover:scale-110"
        />
        <div className="absolute top-4 right-4">
          <span className="bg-white/90 backdrop-blur-sm text-gray-800 font-semibold px-3 py-1 rounded-full text-sm shadow-lg">
            {car.year || '2023'}
          </span>
        </div>
        <div className="absolute top-4 left-4">
          <span className={`${getRandomColor()} text-white font-semibold px-3 py-1 rounded-full text-sm shadow-lg`}>
            {car.fuelType || 'Petrol'}
          </span>
        </div>
      </div>

      {/* Car Info */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {car.brand || 'Car'} {car.model || 'Model'}
            </h3>
            <p className="text-gray-500 text-sm">{car.trim || 'Premium Edition'}</p>
          </div>
          {car.price && (
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-600">${car.price.toLocaleString()}</p>
              <p className="text-gray-500 text-sm">Starting Price</p>
            </div>
          )}
        </div>

        {/* Specifications */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {car.mileage && (
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm text-gray-600">{car.mileage.toLocaleString()} miles</span>
            </div>
          )}
          
          {car.transmission && (
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
              <span className="text-sm text-gray-600">{car.transmission}</span>
            </div>
          )}
          
          {car.color && (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full border border-gray-300" style={{ backgroundColor: car.color.toLowerCase() }}></div>
              <span className="text-sm text-gray-600 capitalize">{car.color}</span>
            </div>
          )}
          
          {car.engine && (
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-sm text-gray-600">{car.engine}</span>
            </div>
          )}
        </div>

        {car.description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{car.description}</p>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Link 
            to={`/car/${carId}`}
            className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-105 text-sm text-center"
          >
            View Details
          </Link>
          <button className="flex-1 border border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 font-semibold py-3 px-4 rounded-lg transition duration-300 text-sm">
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

export default CarCard