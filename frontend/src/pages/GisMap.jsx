import React, { useEffect, useRef } from 'react'
import { Map, NavigationControl, LngLatBounds, setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import 'maplibre-gl/dist/maplibre-gl.css'
import kuchingRoad from '../data/kuchingRoad'

setWorkerUrl(workerUrl)

const GisMap = () => {
  const containerRef = useRef(null)

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [110.3593, 1.5535],
      zoom: 12,
    })

    map.addControl(new NavigationControl(), 'top-right')

    map.on('load', () => {
      map.addSource('roads', { type: 'geojson', data: kuchingRoad })
      map.addLayer({
        id: 'roads-line',
        type: 'line',
        source: 'roads',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#0891b2', 'line-width': 5 },
      })

      const bounds = new LngLatBounds()
      kuchingRoad.features.forEach((f) =>
        f.geometry.coordinates.forEach((c) => bounds.extend(c))
      )
      map.fitBounds(bounds, { padding: 40 })
    })

    return () => map.remove()
  }, [])

  return <div ref={containerRef} className='h-full w-full' />
}

export default GisMap