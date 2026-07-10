import React from 'react'
import './CountryDetailShimmer.css'

export default function CountryDetailShimmer() {
  return (
    <div className="country-details shimmer">
      {/* Flag Skeleton */}
      <div className="flag"></div>
      
      <div className="details-text-container">
        {/* Title Skeleton */}
        <h1 className="title"></h1>
        
        {/* Mirroring your real data's text layout columns */}
        <div className="details-text">
          <div className="left-column">
            <p></p>
            <p></p>
            <p></p>
            <p></p>
            <p></p>
          </div>
          <div className="right-column">
            <p></p>
            <p></p>
            <p></p>
          </div>
        </div>

        {/* Border Countries Skeleton Row */}
        <div className="border-countries-shimmer">
          <div className="border-label"></div>
          <div className="border-btn"></div>
          <div className="border-btn"></div>
          <div className="border-btn"></div>
        </div>
      </div>
    </div>
  )
}