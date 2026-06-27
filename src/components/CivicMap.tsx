import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Info, PlusCircle, Trees, ShieldAlert, ShoppingBag, Trash2, Droplets } from 'lucide-react';
import { Report, ReportCategory } from '../types';

interface CivicMapProps {
  reports: Report[];
  selectedReportId: string | null;
  onSelectReport: (id: string) => void;
  onInitiateReportAtCoords: (lat: number, lng: number, locationName: string) => void;
}

const CATEGORY_COLORS: Record<ReportCategory, { bg: string; text: string; border: string; iconBg: string }> = {
  Infrastructure: { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-300', iconBg: 'bg-amber-500' },
  Sanitation: { bg: 'bg-teal-100', text: 'text-teal-800', border: 'border-teal-300', iconBg: 'bg-teal-500' },
  Safety: { bg: 'bg-rose-100', text: 'text-rose-800', border: 'border-rose-300', iconBg: 'bg-rose-500' },
  Utilities: { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-300', iconBg: 'bg-indigo-500' },
  Environment: { bg: 'bg-emerald-100', text: 'text-emerald-800', border: 'border-emerald-300', iconBg: 'bg-emerald-600' }
};

export default function CivicMap({
  reports,
  selectedReportId,
  onSelectReport,
  onInitiateReportAtCoords
}: CivicMapProps) {
  const [hoveredReport, setHoveredReport] = useState<Report | null>(null);
  const [tempCoords, setTempCoords] = useState<{ x: number; y: number } | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Clear temporary marker when a report is selected
  useEffect(() => {
    if (selectedReportId) {
      setTempCoords(null);
    }
  }, [selectedReportId]);

  const handleMapClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    
    // Check if clicked element was a marker or map interactive component
    const target = e.target as SVGElement;
    if (target.closest('.map-marker') || target.closest('.no-click-trigger')) {
      return;
    }

    const rect = svgRef.current.getBoundingClientRect();
    // Calculate SVG coordinate space coordinates (viewBox is 800 x 500)
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 800);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 500);

    // Ensure within reasonable bounds
    if (x >= 0 && x <= 800 && y >= 0 && y <= 500) {
      setTempCoords({ x, y });
    }
  };

  const handleConfirmAddReport = () => {
    if (!tempCoords) return;
    
    // Deduce simulated location name based on coordinates
    let locName = 'Circular Road Corridor';
    if (tempCoords.x > 300 && tempCoords.x < 500 && tempCoords.y > 100 && tempCoords.y < 350) {
      locName = 'Defense Colony Area';
    } else if (tempCoords.x > 500 && tempCoords.y > 350) {
      locName = 'Sector 4 Market Corridor';
    } else if (tempCoords.x < 300 && tempCoords.y > 350) {
      locName = 'Mall Road Junction';
    } else if (tempCoords.x < 300 && tempCoords.y < 200) {
      locName = 'Station Road Hillbend';
    } else if (tempCoords.x > 400 && tempCoords.y < 200) {
      locName = 'Gandhi Park North';
    }

    onInitiateReportAtCoords(tempCoords.y, tempCoords.x, locName);
    setTempCoords(null);
  };

  const getCategoryIcon = (category: ReportCategory) => {
    switch (category) {
      case 'Infrastructure': return <PlusCircle className="w-3 h-3 text-white" />;
      case 'Sanitation': return <Trash2 className="w-3 h-3 text-white" />;
      case 'Safety': return <ShieldAlert className="w-3 h-3 text-white" />;
      case 'Utilities': return <Droplets className="w-3 h-3 text-white" />;
      case 'Environment': return <Trees className="w-3 h-3 text-white" />;
    }
  };

  return (
    <div className="relative bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg h-[400px] md:h-[500px]">
      {/* Map Header Overlay */}
      <div className="absolute top-4 left-4 z-10 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-3 rounded-lg max-w-xs pointer-events-none md:pointer-events-auto">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
          Live Meerut Cantt GIS Portal
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Click any active pin to view issues, or click anywhere on the empty map to report a new issue at those coordinates.
        </p>
      </div>

      {/* Map SVG Grid */}
      <svg
        ref={svgRef}
        viewBox="0 0 800 500"
        className="w-full h-full object-cover cursor-crosshair select-none"
        onClick={handleMapClick}
      >
        {/* Land base */}
        <rect width="800" height="500" fill="#1e293b" />
        
        {/* Aesthetic Grid lines */}
        <g opacity="0.15">
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="500" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 50} x2="800" y2={i * 50} stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" />
          ))}
        </g>

        {/* Zones / Sectors (Polygons) */}
        {/* Gandhi Park (Emerald Green Zone) */}
        <polygon
          points="400,80 580,110 540,240 380,210"
          fill="#065f46"
          opacity="0.35"
          className="no-click-trigger"
        />
        <text x="470" y="160" fill="#a7f3d0" fontSize="13" fontWeight="600" opacity="0.6" letterSpacing="2" className="pointer-events-none select-none no-click-trigger">
          GANDHI PARK
        </text>

        {/* Defense Colony (Residential Gray-Blue Zone) */}
        <polygon
          points="250,220 400,200 450,380 280,390"
          fill="#334155"
          opacity="0.25"
          className="no-click-trigger"
        />
        <text x="310" y="300" fill="#cbd5e1" fontSize="13" fontWeight="600" opacity="0.5" letterSpacing="2" className="pointer-events-none select-none no-click-trigger">
          DEFENSE COLONY
        </text>

        {/* Sector 4 Commercial Zone */}
        <polygon
          points="500,320 680,310 700,450 510,460"
          fill="#1e3a8a"
          opacity="0.25"
          className="no-click-trigger"
        />
        <text x="560" y="400" fill="#93c5fd" fontSize="12" fontWeight="600" opacity="0.5" letterSpacing="2" className="pointer-events-none select-none no-click-trigger">
          SECTOR-4 MARKET
        </text>

        {/* Cantonment HQ Zone */}
        <polygon
          points="80,100 240,80 220,180 90,190"
          fill="#0f172a"
          opacity="0.4"
          className="no-click-trigger"
        />
        <text x="110" y="145" fill="#94a3b8" fontSize="11" fontWeight="600" opacity="0.6" letterSpacing="1" className="pointer-events-none select-none no-click-trigger">
          MILITARY EST. (RESTRICTED)
        </text>

        {/* Water Stream (Blue Curvy Ribbon) */}
        <path
          d="M -20,40 Q 150,50 280,150 T 450,250 T 600,420 T 820,450"
          fill="none"
          stroke="#0369a1"
          strokeWidth="16"
          opacity="0.4"
          className="no-click-trigger"
        />
        <text x="650" y="445" fill="#38bdf8" fontSize="10" fontWeight="500" opacity="0.4" className="pointer-events-none select-none no-click-trigger">
          Cantt Canal
        </text>

        {/* Primary Arterial Roads */}
        {/* Mall Road */}
        <path
          d="M 50,260 L 750,230"
          fill="none"
          stroke="#475569"
          strokeWidth="10"
          opacity="0.8"
          className="no-click-trigger"
        />
        {/* Mall Road centerline paint */}
        <path
          d="M 50,260 L 750,230"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="1"
          strokeDasharray="10 12"
          opacity="0.6"
          className="no-click-trigger"
        />
        
        {/* Circular Road */}
        <path
          d="M 200,50 L 200,450 L 700,450"
          fill="none"
          stroke="#475569"
          strokeWidth="8"
          opacity="0.7"
          className="no-click-trigger"
        />
        
        {/* Station Road */}
        <path
          d="M 100,50 L 320,245 L 750,480"
          fill="none"
          stroke="#475569"
          strokeWidth="8"
          opacity="0.7"
          className="no-click-trigger"
        />

        {/* Road Labels */}
        <text x="120" y="275" fill="#94a3b8" fontSize="10" fontWeight="600" transform="rotate(-2, 120, 275)" opacity="0.7" className="pointer-events-none select-none no-click-trigger">
          Mall Road (Primary Arterial)
        </text>
        <text x="130" y="435" fill="#94a3b8" fontSize="10" fontWeight="600" opacity="0.7" className="pointer-events-none select-none no-click-trigger">
          Circular Road
        </text>
        <text x="660" y="420" fill="#94a3b8" fontSize="10" fontWeight="600" transform="rotate(31, 660, 420)" opacity="0.7" className="pointer-events-none select-none no-click-trigger">
          Station Road
        </text>

        {/* Pins for Active Reports */}
        {reports.map((report) => {
          const isSelected = selectedReportId === report.id;
          const isHovered = hoveredReport?.id === report.id;
          const colorObj = CATEGORY_COLORS[report.category] || CATEGORY_COLORS.Infrastructure;

          return (
            <g
              key={report.id}
              transform={`translate(${report.longitude}, ${report.latitude})`}
              className="map-marker cursor-pointer group"
              onClick={(e) => {
                e.stopPropagation();
                onSelectReport(report.id);
              }}
              onMouseEnter={() => setHoveredReport(report)}
              onMouseLeave={() => setHoveredReport(null)}
            >
              {/* Outer pulsing ring for incomplete or highly voted issues */}
              {report.status !== 'Resolved' && (
                <circle
                  r={isSelected ? "18" : "12"}
                  fill="none"
                  stroke={isSelected ? "#10b981" : "#059669"}
                  strokeWidth="2"
                  className="animate-ping"
                  opacity={isSelected ? "0.8" : "0.3"}
                />
              )}

              {/* Pin body aura */}
              <circle
                r={isSelected ? "12" : "9"}
                fill={isSelected ? "#10b981" : colorObj.iconBg.includes('emerald') ? '#059669' : colorObj.iconBg.includes('teal') ? '#0d9488' : colorObj.iconBg.includes('rose') ? '#e11d48' : colorObj.iconBg.includes('amber') ? '#d97706' : '#4f46e5'}
                opacity={isSelected ? "1" : isHovered ? "0.95" : "0.75"}
                className="transition-all duration-200"
              />

              {/* Pin icon glyph container */}
              <g transform="translate(-6, -6)">
                {getCategoryIcon(report.category)}
              </g>

              {/* Tiny Status indicator dot on pin */}
              <circle
                cx="6"
                cy="-6"
                r="3.5"
                fill={report.status === 'Resolved' ? '#10b981' : report.status === 'In Progress' ? '#3b82f6' : '#94a3b8'}
                stroke="#0f172a"
                strokeWidth="1"
              />
            </g>
          );
        })}

        {/* Temporary click placement marker */}
        {tempCoords && (
          <g transform={`translate(${tempCoords.x}, ${tempCoords.y})`} className="no-click-trigger">
            <circle r="14" fill="none" stroke="#f43f5e" strokeWidth="2" className="animate-pulse" />
            <path
              d="M0 -15 L10 -5 L3 -5 L3 15 L-3 15 L-3 -5 L-10 -5 Z"
              fill="#f43f5e"
              transform="scale(0.8) translate(0, -5)"
            />
            <circle cx="0" cy="0" r="3" fill="#ffffff" />
          </g>
        )}
      </svg>

      {/* Temp placement action trigger overlay */}
      {tempCoords && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900 border border-rose-500 p-2.5 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
          <div className="text-left">
            <p className="text-[11px] uppercase font-bold tracking-wider text-rose-400">New Pin Planted</p>
            <p className="text-xs font-semibold text-white">Lat: {tempCoords.y} / Lng: {tempCoords.x}</p>
          </div>
          <button
            onClick={handleConfirmAddReport}
            className="bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white font-bold text-xs py-1.5 px-3 rounded-lg shadow-md transition-all flex items-center gap-1.5"
          >
            <PlusCircle className="w-4 h-4" />
            File Issue Here
          </button>
          <button
            onClick={() => setTempCoords(null)}
            className="text-slate-400 hover:text-white text-xs font-medium px-1.5"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Floating Hover Card Tooltip */}
      {hoveredReport && (
        <div
          className="absolute z-20 bg-slate-900 border border-slate-700/80 p-3 rounded-xl shadow-2xl w-60 pointer-events-none transition-all duration-150"
          style={{
            left: `${Math.min(75, Math.max(5, (hoveredReport.longitude / 800) * 100))}%`,
            top: `${Math.min(70, Math.max(5, (hoveredReport.latitude / 500) * 100 - 20))}%`,
          }}
        >
          <div className="flex items-start justify-between gap-2">
            <span className={`text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded ${CATEGORY_COLORS[hoveredReport.category].bg} ${CATEGORY_COLORS[hoveredReport.category].text}`}>
              {hoveredReport.category}
            </span>
            <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
              hoveredReport.status === 'Resolved' ? 'bg-green-950 text-green-400' :
              hoveredReport.status === 'In Progress' ? 'bg-blue-950 text-blue-400' :
              'bg-slate-800 text-slate-300'
            }`}>
              {hoveredReport.status}
            </span>
          </div>
          <h4 className="text-xs font-bold text-white mt-2 line-clamp-1">{hoveredReport.title}</h4>
          <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{hoveredReport.description}</p>
          <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500 font-medium">
            <span>🗳️ {hoveredReport.upvotes} Upvotes</span>
            <span>📍 {hoveredReport.locationName.split(',')[0]}</span>
          </div>
        </div>
      )}

      {/* Map Legend Overlay */}
      <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-md border border-slate-800 px-3 py-2 rounded-lg text-[10px] font-medium text-slate-300 grid grid-cols-2 gap-x-4 gap-y-1 z-10 pointer-events-none md:pointer-events-auto">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-500"></span> Infrastructure
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-teal-500"></span> Sanitation
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-500"></span> Safety
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-indigo-500"></span> Utilities
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-600"></span> Environment
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full border border-green-400 bg-green-500 animate-pulse"></span> Glowing = Priority
        </div>
      </div>
    </div>
  );
}
