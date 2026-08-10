import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { FACILITIES, type Facility } from "@/data/mock";
import { facilityName } from "@/lib/facility";
import { useT, type DictKey } from "@/i18n";
import { Layers, Crosshair, LocateFixed, Loader2, Share2, CircleStop } from "lucide-react";
import { askKumbhDoot, distanceMeters, formatDistance, walkEta } from "@/lib/kumbhdoot-share";

// Default map home: Ramkund, Panchavati, Nashik
const RAMKUND: [number, number] = [20.0075, 73.79];
const RAMKUND_ZOOM = 15;

const typeColor: Record<Facility["type"], string> = {
  ghat: "#2f7fa8",
  medical: "#dc2626",
  parking: "#4b4f63",
  toilet: "#3f9cab",
  food: "#e2701a",
  info: "#c99a1e",
  temple: "#7b3f16",
  lostfound: "#8b3fa0",
};

const typeGlyph: Record<Facility["type"], string> = {
  ghat: "🛕",
  medical: "✚",
  parking: "P",
  toilet: "WC",
  food: "🍲",
  info: "i",
  temple: "🕉",
  lostfound: "?",
};

function markerIcon(f: Facility, active: boolean) {
  const size = active ? 40 : 32;
  return L.divIcon({
    className: "",
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size + 6],
    html: `<div style="position:relative;width:${size}px;height:${size}px;">
      <div style="position:absolute;left:50%;top:0;transform:translateX(-50%) rotate(45deg);width:${size * 0.72}px;height:${size * 0.72}px;background:${typeColor[f.type]};border:2px solid #fff;border-radius:50% 50% 50% 4px;box-shadow:0 4px 10px rgba(0,0,0,.35);${active ? "animation:kd-pulse 1.4s ease-out infinite;" : ""}"></div>
      <div style="position:absolute;left:50%;top:${size * 0.13}px;transform:translateX(-50%);color:#fff;font-size:${size * 0.36}px;line-height:1;font-weight:700;font-family:system-ui,sans-serif;">${typeGlyph[f.type]}</div>
    </div>`,
  });
}

const userIcon = L.divIcon({
  className: "",
  iconSize: [22, 22],
  iconAnchor: [11, 11],
  html: `<div style="width:22px;height:22px;border-radius:9999px;background:#1d4ed8;border:3px solid #fff;box-shadow:0 0 0 6px rgba(29,78,216,.25),0 2px 8px rgba(0,0,0,.4);"></div>`,
});

type Basemap = "streets" | "satellite" | "terrain";

const BASEMAPS: Record<Basemap, { url: string; attr: string; label: string }> = {
  streets: {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attr: "&copy; OpenStreetMap contributors",
    label: "Streets",
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attr: "Imagery &copy; Esri, Maxar, Earthstar Geographics",
    label: "Satellite",
  },
  terrain: {
    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    attr: "&copy; OpenTopoMap, OpenStreetMap contributors",
    label: "Terrain",
  },
};

export default function LeafletMap({
  focus,
  onSelect,
  items,
}: {
  focus?: string;
  onSelect?: (id: string) => void;
  items?: Facility[];
}) {
  const { t, lang } = useT();
  const points = items ?? FACILITIES;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const userRef = useRef<{ marker: L.Marker; circle: L.Circle } | null>(null);
  const trackRef = useRef<L.Polyline | null>(null);
  const watchRef = useRef<number | null>(null);
  const [basemap, setBasemap] = useState<Basemap>("streets");
  const [tracking, setTracking] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);
  const [sharing, setSharing] = useState(false);
  const [sharedAt, setSharedAt] = useState<string | null>(null);
  const lastSharedRef = useRef<{ lat: number; lng: number } | null>(null);
  const focusRef = useRef<string | undefined>(focus);
  focusRef.current = focus;

  // init map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, { zoomControl: true, scrollWheelZoom: true }).setView(RAMKUND, RAMKUND_ZOOM);
    L.control.scale({ imperial: false }).addTo(map);
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
      tileRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // basemap
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileRef.current) map.removeLayer(tileRef.current);
    const cfg = BASEMAPS[basemap];
    tileRef.current = L.tileLayer(cfg.url, { attribution: cfg.attr, maxZoom: 19 }).addTo(map);
  }, [basemap]);

  // markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    Object.values(markersRef.current).forEach((m) => map.removeLayer(m));
    markersRef.current = {};
    points.forEach((f) => {
      const m = L.marker([f.lat, f.lng], { icon: markerIcon(f, f.id === focus), title: f.name })
        .addTo(map)
        .bindPopup(
          `<div style="min-width:170px">
            <div style="font-size:10px;letter-spacing:.08em;text-transform:uppercase;opacity:.6">${t(`type_${f.type}` as DictKey)}</div>
            <div style="font-weight:600;font-size:15px;margin-top:2px">${facilityName(f, lang)}</div>
            ${f.meta ? `<div style="font-size:12px;opacity:.7;margin-top:2px">${f.meta}</div>` : ""}
            <a href="https://www.google.com/maps/dir/?api=1&destination=${f.lat},${f.lng}" target="_blank" rel="noopener" style="display:inline-block;margin-top:6px;font-size:12px;color:#c2410c;font-weight:600">Directions ↗</a>
          </div>`,
        );
      m.on("click", () => onSelect?.(f.id));
      markersRef.current[f.id] = m;
    });
    // No focus selected: keep the default Ramkund home view.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [points, lang, focus]);

  // focus
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !focus) return;
    const f = points.find((p) => p.id === focus);
    const m = markersRef.current[focus];
    if (!f || !m) return;
    map.flyTo([f.lat, f.lng], Math.max(map.getZoom(), 16), { duration: 0.8 });
    m.openPopup();
  }, [focus, points]);

  const locateOnce = () => {
    if (!navigator.geolocation) return setLocError("Geolocation unavailable on this device");
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLocating(false);
        setLocError(null);
        placeUser(p.coords.latitude, p.coords.longitude, p.coords.accuracy, true);
      },
      (e) => {
        setLocating(false);
        setLocError(e.message || "Unable to get your location");
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const placeUser = (lat: number, lng: number, acc: number, center: boolean) => {
    const map = mapRef.current;
    if (!map) return;
    if (!userRef.current) {
      userRef.current = {
        marker: L.marker([lat, lng], { icon: userIcon, zIndexOffset: 1000 }).addTo(map).bindPopup("You are here"),
        circle: L.circle([lat, lng], { radius: acc, color: "#1d4ed8", weight: 1, fillOpacity: 0.12 }).addTo(map),
      };
    } else {
      userRef.current.marker.setLatLng([lat, lng]);
      userRef.current.circle.setLatLng([lat, lng]).setRadius(acc);
    }
    if (!trackRef.current) {
      trackRef.current = L.polyline([[lat, lng]], { color: "#1d4ed8", weight: 3, opacity: 0.7, dashArray: "6 6" }).addTo(map);
    } else {
      trackRef.current.addLatLng([lat, lng]);
    }
    if (center) map.flyTo([lat, lng], Math.max(map.getZoom(), 16), { duration: 0.8 });
    if (sharingRef.current) maybeShare(lat, lng, acc);
  };

  const sharingRef = useRef(false);

  const shareMessage = (lat: number, lng: number, acc: number) => {
    const target = (items ?? FACILITIES).find((p) => p.id === focusRef.current);
    const coords = `${lat.toFixed(5)}, ${lng.toFixed(5)} (±${Math.round(acc)} m)`;
    if (target) {
      const d = distanceMeters({ lat, lng }, { lat: target.lat, lng: target.lng });
      return `I'm sharing my live location with you for tracking: ${coords}. I'm navigating to ${target.name} — about ${formatDistance(d)} away, roughly ${walkEta(d)} on foot. Guide me there step by step and warn me about crowd or route restrictions.`;
    }
    return `I'm sharing my live location with you for tracking: ${coords}. Tell me the nearest ghats, medical camps, toilets and Anna Kshetras around me and keep tracking me while I move.`;
  };

  const maybeShare = (lat: number, lng: number, acc: number) => {
    const prev = lastSharedRef.current;
    // only re-notify KumbhDoot after ~150 m of movement
    if (prev && distanceMeters(prev, { lat, lng }) < 150) return;
    lastSharedRef.current = { lat, lng };
    setSharedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    askKumbhDoot(shareMessage(lat, lng, acc));
  };

  const toggleShare = () => {
    if (sharing) {
      sharingRef.current = false;
      setSharing(false);
      return;
    }
    if (!navigator.geolocation) return setLocError("Geolocation unavailable on this device");
    setLocError(null);
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLocating(false);
        sharingRef.current = true;
        setSharing(true);
        lastSharedRef.current = null;
        placeUser(p.coords.latitude, p.coords.longitude, p.coords.accuracy, true);
        maybeShare(p.coords.latitude, p.coords.longitude, p.coords.accuracy);
        if (watchRef.current === null) startWatch();
      },
      (e) => {
        setLocating(false);
        setLocError(e.message || "Unable to share your location");
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const startWatch = () => {
    if (!navigator.geolocation || watchRef.current !== null) return;
    setTracking(true);
    watchRef.current = navigator.geolocation.watchPosition(
      (p) => placeUser(p.coords.latitude, p.coords.longitude, p.coords.accuracy, false),
      (e) => {
        setLocError(e.message || "Live tracking stopped");
        setTracking(false);
      },
      { enableHighAccuracy: true, maximumAge: 3000, timeout: 15000 },
    );
  };

  const toggleTracking = () => {
    if (tracking) {
      if (watchRef.current !== null) navigator.geolocation.clearWatch(watchRef.current);
      watchRef.current = null;
      setTracking(false);
      sharingRef.current = false;
      setSharing(false);
      return;
    }
    if (!navigator.geolocation) return setLocError("Geolocation unavailable on this device");
    setLocError(null);
    setTracking(true);
    watchRef.current = navigator.geolocation.watchPosition(
      (p) => placeUser(p.coords.latitude, p.coords.longitude, p.coords.accuracy, false),
      (e) => {
        setLocError(e.message || "Live tracking stopped");
        setTracking(false);
      },
      { enableHighAccuracy: true, maximumAge: 3000, timeout: 15000 },
    );
  };

  useEffect(() => {
    return () => {
      if (watchRef.current !== null) navigator.geolocation.clearWatch(watchRef.current);
    };
  }, []);

  return (
    <div className="relative overflow-hidden rounded-2xl border bg-card shadow-elegant">
      <div ref={containerRef} className="h-[380px] w-full sm:h-[520px] z-0" />

      {/* basemap switcher */}
      <div className="pointer-events-auto absolute right-3 top-3 z-[400] flex flex-col gap-2">
        <div className="flex overflow-hidden rounded-full border bg-card/95 backdrop-blur text-xs shadow-lg">
          {(Object.keys(BASEMAPS) as Basemap[]).map((b) => (
            <button
              key={b}
              onClick={() => setBasemap(b)}
              className={`flex items-center gap-1 px-3 py-1.5 font-medium transition-colors ${basemap === b ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}
            >
              {b === "streets" && <Layers className="h-3.5 w-3.5" />}
              {BASEMAPS[b].label}
            </button>
          ))}
        </div>
      </div>

      {/* location controls */}
      <div className="absolute bottom-6 right-3 z-[400] flex flex-col gap-2">
        <button
          onClick={locateOnce}
          aria-label="Locate me"
          className="flex h-10 w-10 items-center justify-center rounded-full border bg-card/95 shadow-lg backdrop-blur hover:border-accent"
        >
          {locating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Crosshair className="h-4 w-4" />}
        </button>
        <button
          onClick={toggleShare}
          aria-label={sharing ? "Stop sharing live location with KumbhDoot" : "Share live location with KumbhDoot"}
          title={sharing ? "Stop sharing with KumbhDoot" : "Share live location with KumbhDoot"}
          className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-lg backdrop-blur ${sharing ? "bg-accent text-accent-foreground" : "bg-card/95 hover:border-accent"}`}
        >
          {sharing ? <CircleStop className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
        </button>
        <button
          onClick={toggleTracking}
          aria-label="Track my live location"
          className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-lg backdrop-blur ${tracking ? "bg-primary text-primary-foreground" : "bg-card/95 hover:border-accent"}`}
        >
          <LocateFixed className={`h-4 w-4 ${tracking ? "animate-pulse" : ""}`} />
        </button>
      </div>

      {sharing && (
        <div className="absolute left-3 top-3 z-[400] max-w-[75%] rounded-full border bg-accent/95 px-3 py-1.5 text-xs font-medium text-accent-foreground shadow-lg backdrop-blur">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
            Sharing live location with KumbhDoot{sharedAt ? ` · updated ${sharedAt}` : ""}
          </span>
        </div>
      )}

      {(tracking || locError) && (
        <div className="absolute left-3 bottom-6 z-[400] max-w-[70%] rounded-full border bg-card/95 px-3 py-1.5 text-xs shadow-lg backdrop-blur">
          {locError ? (
            <span className="text-destructive">{locError}</span>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" /> Live location tracking on
            </span>
          )}
        </div>
      )}
    </div>
  );
}
