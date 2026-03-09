import React, { useState, useEffect } from 'react'

export default function ParticipantCard({ participant }) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    // Reset states for new participant
    setImageLoaded(false)
    setImageError(false)

    if (!participant?.image) {
      setImageError(true)
      return
    }

    // Create a new Image object to preload and detect when it's loaded
    const img = new Image()
    let timer

    img.onload = () => {
      setImageLoaded(true)
      if (timer) clearTimeout(timer)
    }
    img.onerror = () => {
      setImageError(true)
      if (timer) clearTimeout(timer)
    }
    img.src = participant.image

    // Check if image is already cached/loaded
    if (img.complete) {
      setImageLoaded(true)
    } else {
      // Fallback: hide shimmer after 3 seconds if onLoad doesn't fire
      timer = setTimeout(() => {
        setImageLoaded(true)
      }, 3000)
    }

    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [participant?.image])

  const showShimmer = !imageLoaded && !imageError

  return (
    <div className="participant-card">
      {/* Shimmer effect while loading */}
      {showShimmer && (
        <div className="shimmer-effect">
          <div className="shimmer-bg animate-pulse bg-gray-700 rounded"></div>
        </div>
      )}

      {/* Actual image */}
      <img
        src={participant.image}
        alt={participant.name}
        onLoad={() => setImageLoaded(true)}
        onError={() => setImageError(true)}
        style={{ display: showShimmer ? 'none' : 'block' }}
        className="w-full h-full object-cover"
      />

      {/* Participant info */}
      <div className="participant-info">
        <h3>{participant.name}</h3>
        <p>{participant.role}</p>
      </div>
    </div>
  )
}
