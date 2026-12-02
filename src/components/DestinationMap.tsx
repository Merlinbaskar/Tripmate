import { useCallback, useEffect, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Loader2, MapPin, Search } from 'lucide-react';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

interface ResolvedPlace {
  id: string;
  name: string;
  address: string;
  location: { lat: number; lng: number };
  rating?: number | null;
  googleMapsURI?: string | null;
}

interface DestinationMapProps {
  searchQuery: string;
  title?: string;
  heightClass?: string;
  showSearchInput?: boolean;
}

function PlaceMarkerItem({
  place,
  index,
  isSelected,
  onSelect,
  onClose,
}: {
  place: ResolvedPlace;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onClose: () => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title={place.name}
        onClick={onSelect}
      >
        <Pin
          background={isSelected ? '#059669' : '#0369A1'}
          borderColor={isSelected ? '#047857' : '#075985'}
          glyphColor="#FFFFFF"
          glyphText={String(index + 1)}
        />
      </AdvancedMarker>
      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={onClose}>
          <div className="p-1 text-slate-900">
            <p className="font-display text-sm font-semibold text-slate-900">{place.name}</p>
            {place.address && (
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{place.address}</p>
            )}
            <div className="mt-2 flex items-center justify-between gap-3 text-xs">
              {typeof place.rating === 'number' ? (
                <span className="font-mono font-medium text-slate-700 tabular-nums">
                  Rating {place.rating.toFixed(1)} / 5
                </span>
              ) : (
                <span className="text-slate-500">Point of interest</span>
              )}
              {place.googleMapsURI && (
                <a
                  href={place.googleMapsURI}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-sky-700 hover:text-sky-900"
                >
                  Open Maps
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapViewportContent({
  activeQuery,
  heightClass,
}: {
  activeQuery: string;
  heightClass: string;
}) {
  const map = useMap();
  const coreLib = useMapsLibrary('core');
  const placesLib = useMapsLibrary('places');
  const status = useApiLoadingStatus();

  const [places, setPlaces] = useState<ResolvedPlace[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runPlaceSearch = useCallback(
    async (query: string) => {
      if (!placesLib || !query.trim()) return;
      setLoading(true);
      setError(null);
      try {
        // Modern Places API (New): Place.searchByText via Maps JavaScript SDK
        // https://developers.google.com/maps/documentation/javascript/place-search?utm_campaign=gmp_mcp_codeassist_v1_aistudio
        const { places: foundPlaces } = await placesLib.Place.searchByText({
          textQuery: query,
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'rating',
            'googleMapsURI',
            'viewport',
          ],
          maxResultCount: 6,
        });

        const list: ResolvedPlace[] = [];
        const bounds = coreLib ? new coreLib.LatLngBounds() : null;

        for (const p of foundPlaces ?? []) {
          if (!p.location) continue;
          const loc = { lat: p.location.lat(), lng: p.location.lng() };
          bounds?.extend(loc);
          list.push({
            id: p.id || `${loc.lat}-${loc.lng}`,
            name: p.displayName || query,
            address: p.formattedAddress || '',
            location: loc,
            rating: p.rating ?? null,
            googleMapsURI: p.googleMapsURI ?? null,
          });
        }

        setPlaces(list);
        if (list.length > 0) {
          setSelectedId(list[0].id);
          if (map) {
            if (list.length === 1 || !bounds) {
              map.setCenter(list[0].location);
              map.setZoom(12);
            } else {
              map.fitBounds(bounds, 56);
            }
          }
        } else {
          setSelectedId(null);
          setError(`No map results found for "${query}". Try a broader destination name.`);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429') ||
          msg.includes('Quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setError('Unable to load live places right now. Please try searching another location.');
      } finally {
        setLoading(false);
      }
    },
    [placesLib, coreLib, map]
  );

  useEffect(() => {
    if (placesLib && activeQuery) {
      runPlaceSearch(activeQuery);
    }
  }, [placesLib, activeQuery, runPlaceSearch]);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="flex h-72 flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
        <MapPin className="h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 font-display text-sm font-semibold text-slate-900">
          Interactive map unavailable
        </p>
        <p className="mt-1 max-w-md text-xs text-slate-600">
          Google Maps could not initialize. Verify that your Maps JavaScript API and Places API
          (New) are enabled for your configured API key.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className={`relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 ${heightClass}`}>
        <GoogleMap
          defaultCenter={{ lat: 13.0827, lng: 80.2707 }}
          defaultZoom={6}
          mapId="DEMO_MAP_ID"
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
          onClick={() => setSelectedId(null)}
        >
          {places.map((place, idx) => (
            <PlaceMarkerItem
              key={place.id}
              place={place}
              index={idx}
              isSelected={place.id === selectedId}
              onSelect={() => setSelectedId(place.id)}
              onClose={() => setSelectedId(null)}
            />
          ))}
        </GoogleMap>

        {loading && (
          <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-700" aria-hidden="true" />
            Locating places on Google Maps…
          </div>
        )}
      </div>

      {error && (
        <p className="text-xs text-amber-800" role="status">
          {error}
        </p>
      )}

      {places.length > 0 && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place, idx) => {
            const active = place.id === selectedId;
            return (
              <button
                key={place.id}
                type="button"
                onClick={() => {
                  setSelectedId(place.id);
                  map?.panTo(place.location);
                  map?.setZoom(13);
                }}
                className={`flex items-start gap-2.5 rounded-lg border p-2.5 text-left transition-colors ${
                  active
                    ? 'border-emerald-600 bg-emerald-50/50 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span className="mt-0.5 font-mono text-xs font-semibold text-sky-700 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-slate-900">{place.name}</p>
                  <p className="mt-0.5 truncate text-xs text-slate-500">
                    {place.address || 'Click to center on map'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function DestinationMap({
  searchQuery,
  title = 'Interactive Destination Map',
  heightClass = 'h-[360px] sm:h-[420px]',
  showSearchInput = true,
}: DestinationMapProps) {
  const [inputQuery, setInputQuery] = useState(searchQuery);
  const [activeQuery, setActiveQuery] = useState(searchQuery);

  useEffect(() => {
    setInputQuery(searchQuery);
    setActiveQuery(searchQuery);
  }, [searchQuery]);

  if (!MAPS_API_KEY) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h3 className="font-display text-base font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm text-slate-600">
          Interactive maps require a Google Maps Platform API key configured in{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
            VITE_GOOGLE_MAPS_API_KEY
          </code>
          . See the README for step-by-step setup instructions.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-base font-semibold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500">
            Live Google Maps points of interest for {activeQuery}
          </p>
        </div>

        {showSearchInput && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (inputQuery.trim()) {
                setActiveQuery(inputQuery.trim());
              }
            }}
            className="flex w-full items-center gap-2 sm:w-auto"
          >
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Search attraction or city"
                aria-label="Search attraction or city on Google Maps"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-slate-900 px-4 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              Locate
            </button>
          </form>
        )}
      </div>

      <APIProvider
        apiKey={MAPS_API_KEY}
        libraries={['places', 'marker']}
        language="en"
        region="IN"
      >
        <MapViewportContent activeQuery={activeQuery} heightClass={heightClass} />
      </APIProvider>
    </div>
  );
}
