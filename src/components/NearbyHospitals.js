import { useState, useEffect, useCallback } from 'react';
import { APIProvider, Map, AdvancedMarker, useMap } from '@vis.gl/react-google-maps';
import { MapPin, Phone, Navigation, AlertTriangle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import Navbar from './Navbar';

const GOOGLE_MAPS_API_KEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

const SAMPLE_HOSPITALS = [
  { id: 1, name: "Fortis Hospital - Cardiac Emergency", address: "Sector 62, Noida", phone: "1860-500-1066", distance: "2.3 km", time: "8 mins", lat: 28.6129, lng: 77.3571, facilities: ["Cath Lab", "ICU", "Emergency Care"] },
  { id: 2, name: "Apollo Hospital - Heart Center", address: "Sarita Vihar, Delhi", phone: "1860-500-1066", distance: "4.5 km", time: "15 mins", lat: 28.5355, lng: 77.2856, facilities: ["24/7 Emergency", "Cardiac ICU", "Angioplasty"] },
  { id: 3, name: "Max Super Speciality Hospital", address: "Patparganj, Delhi", phone: "011-4055-4055", distance: "5.8 km", time: "18 mins", lat: 28.6315, lng: 77.3007, facilities: ["Emergency", "Cardiac Care", "ICU"] }
];

const MapContent = ({ hospitals, selectedHospital, onSelectHospital }) => {
  const map = useMap();
  useEffect(() => {
    if (map && selectedHospital) { map.panTo({ lat: selectedHospital.lat, lng: selectedHospital.lng }); map.setZoom(15); }
  }, [map, selectedHospital]);
  return (
    <>
      {hospitals.map((hospital) => (
        <AdvancedMarker key={hospital.id} position={{ lat: hospital.lat, lng: hospital.lng }} onClick={() => onSelectHospital(hospital)}>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${selectedHospital?.id === hospital.id ? 'bg-red-600 scale-125' : 'bg-teal-600'} transition-all`}>
            <MapPin className="w-5 h-5 text-white" />
          </div>
        </AdvancedMarker>
      ))}
    </>
  );
};

const NearbyHospitals = ({ riskLevel, showNavbar = false }) => {
  const [hospitals] = useState(SAMPLE_HOSPITALS);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [userLocation, setUserLocation] = useState({ lat: 28.6139, lng: 77.2090 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => { setUserLocation({ lat: position.coords.latitude, lng: position.coords.longitude }); setLoading(false); },
        () => { setLoading(false); }
      );
    } else { setLoading(false); }
  }, []);

  const handleSelectHospital = useCallback((hospital) => { setSelectedHospital(hospital); }, []);
  const openDirections = (hospital) => { window.open(`https://www.google.com/maps/dir/?api=1&destination=${hospital.lat},${hospital.lng}`, '_blank'); };
  const callHospital = (phone) => { window.location.href = `tel:${phone}`; };
  const isCritical = riskLevel === 'critical';

  if (!GOOGLE_MAPS_API_KEY || GOOGLE_MAPS_API_KEY === 'YOUR_GOOGLE_MAPS_API_KEY') {
    return (
      <div className="min-h-screen bg-slate-50">
        {showNavbar && <Navbar />}
        <div className="max-w-4xl mx-auto px-6 py-8">
          <Card className="border-slate-100 shadow-sm">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <MapPin className="w-5 h-5 text-red-600" />Nearby Cardiac Emergency Centers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-2 text-yellow-700">
                  <AlertTriangle className="w-5 h-5" /><span>Google Maps API key not configured. Showing sample hospitals.</span>
                </div>
              </div>
              {isCritical && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2 text-red-700 font-semibold">
                    <AlertTriangle className="w-5 h-5" /><span>EMERGENCY: Call ambulance immediately - 108 or 102</span>
                  </div>
                </div>
              )}
              <div className="space-y-4">
                {hospitals.map((hospital) => (
                  <div key={hospital.id} className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all cursor-pointer" onClick={() => setSelectedHospital(hospital)}>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-slate-900">{hospital.name}</h3>
                        <p className="text-sm text-slate-500">{hospital.address}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-slate-900">{hospital.distance}</div>
                        <div className="text-xs text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" /> {hospital.time}</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {hospital.facilities.map((f, i) => (<span key={i} className="px-2 py-1 rounded-full bg-teal-50 text-teal-700 text-xs">{f}</span>))}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); callHospital(hospital.phone); }} className="flex-1" data-testid={`call-hospital-${hospital.id}`}>
                        <Phone className="w-4 h-4 mr-1" /> Call
                      </Button>
                      <Button size="sm" onClick={(e) => { e.stopPropagation(); openDirections(hospital); }} className="flex-1 bg-teal-600 hover:bg-teal-500" data-testid={`directions-hospital-${hospital.id}`}>
                        <Navigation className="w-4 h-4 mr-1" /> Directions
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {showNavbar && <Navbar />}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="space-y-6" data-testid="nearby-hospitals">
          {isCritical && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center gap-2 text-red-700 font-semibold">
                <AlertTriangle className="w-5 h-5" /><span>EMERGENCY: Call ambulance immediately - 108 or 102</span>
              </div>
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-slate-100 shadow-sm overflow-hidden">
              <div className="h-[400px]">
                <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
                  <Map style={{ width: '100%', height: '100%' }} defaultCenter={userLocation} defaultZoom={12} mapId="heartguard-map" gestureHandling="greedy" disableDefaultUI={false} zoomControl={true}>
                    <MapContent hospitals={hospitals} selectedHospital={selectedHospital} onSelectHospital={handleSelectHospital} />
                    <AdvancedMarker position={userLocation}>
                      <div className="w-6 h-6 rounded-full bg-blue-500 border-4 border-white shadow-lg animate-pulse" />
                    </AdvancedMarker>
                  </Map>
                </APIProvider>
              </div>
            </Card>
            <Card className="border-slate-100 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="font-heading flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-red-600" />Nearest Cardiac Centers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 max-h-[350px] overflow-y-auto">
                {hospitals.map((hospital) => (
                  <div key={hospital.id} className={`p-4 rounded-xl border transition-all cursor-pointer ${selectedHospital?.id === hospital.id ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-slate-300'}`} onClick={() => handleSelectHospital(hospital)}>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-slate-900 text-sm">{hospital.name}</h3>
                      <span className="text-xs text-slate-500">{hospital.time}</span>
                    </div>
                    <p className="text-xs text-slate-500 mb-2">{hospital.address}</p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); callHospital(hospital.phone); }} className="flex-1 h-8 text-xs">
                        <Phone className="w-3 h-3 mr-1" /> {hospital.phone}
                      </Button>
                      <Button size="sm" onClick={(e) => { e.stopPropagation(); openDirections(hospital); }} className="h-8 text-xs bg-teal-600 hover:bg-teal-500">
                        <Navigation className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NearbyHospitals;