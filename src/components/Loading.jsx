import React from 'react'

const Loading = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <div className="loading-dots inline-block relative w-20 h-20">
          <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mt-6 mb-2">Loading Premium Cars</h2>
        <p className="text-gray-600">Please wait while we fetch the latest inventory...</p>
      </div>
    </div>
  )
}

export default Loading