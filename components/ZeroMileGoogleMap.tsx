'use client';

import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  Pin,
  useMap,
  useMapsLibrary,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { STUDIO_INFO } from '@/lib/cake-data';

interface ResolvedPlace {
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  googleMapsURI?: string;
}

interface ZeroMileMapInnerProps {
  onResolved: (place: ResolvedPlace) => void;
  onError: (msg: string) => void;
}

function ZeroMileMapInner({ onResolved, onError }: ZeroMileMapInnerProps) {
  const map = useMap();
  const placesLibrary = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [place, setPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);

  const onResolvedRef = useRef(onResolved);
  const onErrorRef = useRef(onError);
  const lastFetchedQueryRef = useRef<string | null>(null);

  useEffect(() => {
    onResolvedRef.current = onResolved;
    onErrorRef.current = onError;
  }, [onResolved, onError]);

  useEffect(() => {
    if (!placesLibrary || !map) return;

    const queryKey = STUDIO_INFO.googleMapsSearchQuery;
    if (lastFetchedQueryRef.current === queryKey) return;

    let cancelled = false;
    const { Place } = placesLibrary;

    Place.searchByText({
      textQuery: queryKey,
      fields: ['displayName', 'location', 'formattedAddress', 'googleMapsURI'],
      maxResultCount: 1,
      language: 'en',
      region: 'in',
    })
      .then((res) => {
        if (cancelled) return;
        lastFetchedQueryRef.current = queryKey;
        const first = res.places?.[0];
        if (!first?.location) {
          onErrorRef.current('Could not find Zero Mile location details.');
          return;
        }
        const resolved: ResolvedPlace = {
          displayName: first.displayName ?? 'Zero Mile Stone',
          formattedAddress: first.formattedAddress ?? STUDIO_INFO.address,
          location: {
            lat: first.location.lat(),
            lng: first.location.lng(),
          },
          googleMapsURI: first.googleMapsURI ?? undefined,
        };
        setPlace(resolved);
        map.setCenter(resolved.location);
        map.setZoom(16);
        onResolvedRef.current(resolved);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedQueryRef.current = queryKey;
        const msg = String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onErrorRef.current('Interactive map lookup is temporarily unavailable.');
      });

    return () => {
      cancelled = true;
    };
  }, [placesLibrary, map]);

  if (!place) return null;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title={place.displayName}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#E5A93C" borderColor="#0b0909" glyphColor="#0b0909" scale={1.15} />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#0b0909] font-body">
            <p className="text-sm font-bold leading-snug">{place.displayName}</p>
            <p className="text-xs text-[#3b332f] mt-1 leading-relaxed">
              {place.formattedAddress}
            </p>
            <a
              href={place.googleMapsURI || STUDIO_INFO.googleMapsFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#9a630a] hover:underline mt-2"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface ZeroMileGoogleMapProps {
  apiKey: string;
  heightClassName?: string;
}

export function ZeroMileGoogleMap({
  apiKey,
  heightClassName = 'h-[320px]',
}: ZeroMileGoogleMapProps) {
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [mapError, setMapError] = useState('');

  if (!apiKey) {
    return (
      <div className="w-full flex flex-col">
        <div className={`relative w-full ${heightClassName} bg-surface-band overflow-hidden`}>
          <iframe
            title="Zero Mile Stone, Nagpur — Google Maps"
            src="https://maps.google.com/maps?q=Zero%20Mile%20Stone%2C%20Nagpur%2C%20Maharashtra%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
        <div className="px-5 py-4 bg-surface-card border-t hairline-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary/40 bg-surface-band text-primary shrink-0">
              <MapPin className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="font-label text-[13px] font-semibold text-on-surface truncate">
                Zero Mile Stone, Nagpur
              </span>
              <span className="font-body text-[12px] text-muted-text truncate">
                {STUDIO_INFO.address}
              </span>
            </div>
          </div>
          <a
            href={STUDIO_INFO.googleMapsFallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border hairline-border bg-surface-band px-4 py-2 font-button text-[11px] tracking-[1.2px] font-semibold uppercase text-gold-highlight hover:border-primary transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open in Maps</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col">
      <div className={`relative w-full ${heightClassName} bg-surface-band overflow-hidden`}>
        <APIProvider apiKey={apiKey} language="en" region="IN">
          <GoogleMap
            mapId="DEMO_MAP_ID"
            defaultCenter={{ lat: 0, lng: 0 }}
            defaultZoom={2}
            gestureHandling="cooperative"
            disableDefaultUI={false}
            streetViewControl={false}
            mapTypeControl={false}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            className="w-full h-full"
          >
            <ZeroMileMapInner
              onResolved={(p) => {
                setResolvedPlace(p);
                setMapError('');
              }}
              onError={(msg) => setMapError(msg)}
            />
          </GoogleMap>
        </APIProvider>
      </div>

      {/* Place metadata bar populated strictly from Places API response */}
      <div className="px-5 py-4 bg-surface-card border-t hairline-border flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="font-label text-[13px] font-semibold text-on-surface truncate">
            {resolvedPlace ? resolvedPlace.displayName : 'Zero Mile, Nagpur'}
          </span>
          <span className="font-body text-[12px] text-muted-text truncate">
            {mapError
              ? mapError
              : resolvedPlace
                ? resolvedPlace.formattedAddress
                : 'Loading location from Google Maps…'}
          </span>
        </div>
        <a
          href={resolvedPlace?.googleMapsURI || STUDIO_INFO.googleMapsFallbackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border hairline-border bg-surface-band px-4 py-2 font-button text-[11px] tracking-[1.2px] font-semibold uppercase text-gold-highlight hover:border-primary transition-colors whitespace-nowrap shrink-0"
        >
          <span>Open in Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
