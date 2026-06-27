import React, { useState } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  AlertOctagon, 
  Droplets, 
  Activity, 
  CornerDownRight, 
  Users, 
  ShieldAlert, 
  Zap, 
  Compass, 
  CheckCircle,
  HelpCircle,
  ArrowRight,
  CloudRain,
  Flame,
  Calendar
} from 'lucide-react';
import { Report } from '../types';

interface PredictiveInsightsProps {
  reports: Report[];
}

interface ScenarioType {
  id: string;
  name: string;
  icon: React.ReactNode;
  desc: string;
  impactLevel: 'High' | 'Medium' | 'Low';
  impactColor: string;
}

const SCENARIOS: ScenarioType[] = [
  { 
    id: 'heavy-monsoon', 
    name: 'Heavy Monsoon Storm (+120mm)', 
    icon: <CloudRain className="w-5 h-5 text-blue-500" />, 
    desc: 'Simulate intense rainfall patterns stress-testing low-lying drainage pipelines.',
    impactLevel: 'High',
    impactColor: 'text-rose-600 bg-rose-50 border-rose-100'
  },
  { 
    id: 'heat-wave', 
    name: 'Summer Heat Wave (44°C Peak)', 
    icon: <Flame className="w-5 h-5 text-amber-500" />, 
    desc: 'Simulate extreme summer temperature causing power grid fatigue and water leakage bursts.',
    impactLevel: 'Medium',
    impactColor: 'text-amber-600 bg-amber-50 border-amber-100'
  },
  { 
    id: 'public-festival', 
    name: 'Public Festival / High Footfall Event', 
    icon: <Users className="w-5 h-5 text-emerald-500" />, 
    desc: 'Simulate commercial zone crowded events straining public sanitation and street safety.',
    impactLevel: 'Medium',
    impactColor: 'text-emerald-600 bg-emerald-50 border-emerald-100'
  }
];

export default function PredictiveInsights({ reports }: PredictiveInsightsProps) {
  const [selectedScenario, setSelectedScenario] = useState<string>('heavy-monsoon');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationRunCount, setSimulationRunCount] = useState(0);

  // Dynamic state based on simulated scenario
  const getSimulatedData = () => {
    if (selectedScenario === 'heavy-monsoon') {
      return {
        cloggingRisk: 86,
        surfaceRisk: 64,
        lightingRisk: 42,
        vulnerableZone: 'Sector 4 Market Corridor & Lower Park Basin',
        recommendations: [
          {
            id: 'rec-1',
            task: 'Proactive Sewer Desilting Deployment',
            ward: 'Ward 3 (Sectors 3 & 4)',
            urgency: 'Immediate',
            impactScore: 'Prevents water logging up to 80,000 sq ft.',
            status: 'Pending Dispatch'
          },
          {
            id: 'rec-2',
            task: 'Secure Loose Cable Junction Boxes',
            ward: 'Defense Colony Central Area',
            urgency: 'Medium Term',
            impactScore: 'Mitigates live wire short-circuit risk near walkways.',
            status: 'Assigned to Ward Engineer'
          }
        ],
        hotspots: [
          { lat: 400, lng: 580, risk: '92% Flooding Probability', label: 'Lower Market Drain Junction' },
          { lat: 140, lng: 480, risk: '78% High Pipe Strain', label: 'Gandhi Park North Pipeline' }
        ]
      };
    } else if (selectedScenario === 'heat-wave') {
      return {
        cloggingRisk: 18,
        surfaceRisk: 78,
        lightingRisk: 82,
        vulnerableZone: 'Station Road Hillbend & Central Commercial Hub',
        recommendations: [
          {
            id: 'rec-3',
            task: 'Reinforce Water Pipeline Joint Sleeves',
            ward: 'Sector 4 Commercial Hub',
            urgency: 'High',
            impactScore: 'Saves 35,000 Litres of drinking water from thermal pressure bursts.',
            status: 'Pending Dispatch'
          },
          {
            id: 'rec-4',
            task: 'Proactive Transformers Thermal Inspection',
            ward: 'Mall Road West Crossing',
            urgency: 'Immediate',
            impactScore: 'Reduces street lighting system blackout probability by 90%.',
            status: 'Scheduled'
          }
        ],
        hotspots: [
          { lat: 160, lng: 200, risk: '88% Power Substation Load', label: 'Hillbend Transformer Unit 2' },
          { lat: 250, lng: 350, risk: '74% Asphalt Softening', label: 'Mall Road West Junction' }
        ]
      };
    } else {
      // public festival
      return {
        cloggingRisk: 74,
        surfaceRisk: 35,
        lightingRisk: 68,
        vulnerableZone: 'Sector 4 Market Plaza & Gandhi Park Entrance',
        recommendations: [
          {
            id: 'rec-5',
            task: 'Deploy Secondary Sanitation Roll-off Dumpsters',
            ward: 'Sector 4 Main Market Plaza',
            urgency: 'Immediate',
            impactScore: 'Prevents up to 4 Tons of festive garbage litter accumulation.',
            status: 'Active Assignment'
          },
          {
            id: 'rec-6',
            task: 'Install High-Visibility Temporary Caution Bollards',
            ward: 'Gandhi Park Gate Corridor',
            urgency: 'Medium Term',
            impactScore: 'Prevents pedestrian sidewalk spillover and minor vehicle scrapes.',
            status: 'Assigned'
          }
        ],
        hotspots: [
          { lat: 400, lng: 580, risk: '95% Waste Accumulation Density', label: 'Sector 4 Central Market Plaza' },
          { lat: 140, lng: 480, risk: '71% Pedestrian Choke Point', label: 'Gandhi Park Gate 1 Area' }
        ]
      };
    }
  };

  const currentData = getSimulatedData();

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setSimulationRunCount(prev => prev + 1);
    }, 1200);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Page Title & Sparkle AI Badge banner */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-[20%] translate-y-[-20%] w-[240px] h-[240px] rounded-full bg-emerald-500/5 blur-[60px] pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-black tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-600 fill-emerald-100" />
                Gemini AI Predictive Engine
              </span>
              <span className="text-[10px] uppercase font-black tracking-widest text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
                SLA Forecast v2.4
              </span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-800 tracking-tight mt-1.5">
              District Risk Forecasting & Predictive Insights
            </h2>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-2xl">
              Utilize neural network time-series prediction trained on historical reported issues, spatial grid load density, and weather patterns to forecast infrastructural failure hazards before they manifest.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Calculated SLA confidence</span>
              <span className="text-sm font-extrabold text-emerald-600">91.8% Accuracy</span>
            </div>
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* THREE MAIN RISK METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        
        {/* Metric 1: Drainage / Storm Water */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between relative">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Sewer Clogging & Water Logging
              </span>
              <span className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                <Droplets className="w-4 h-4" />
              </span>
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">
                {currentData.cloggingRisk}%
              </h3>
              <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-sm ${
                currentData.cloggingRisk > 70 ? 'bg-red-50 text-red-700' : 'bg-slate-100 text-slate-600'
              }`}>
                {currentData.cloggingRisk > 70 ? 'CRITICAL RISK' : 'STABLE'}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              Based on rainfall intensity simulation and current municipal pipe silt level measurements.
            </p>
          </div>

          <div className="mt-4">
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-700 ${
                  currentData.cloggingRisk > 70 ? 'bg-red-500' : 'bg-blue-500'
                }`}
                style={{ width: `${currentData.cloggingRisk}%` }}
              />
            </div>
            <p className="text-[9px] text-slate-400 mt-1.5">
              Last model recalculation: <span className="font-semibold text-slate-600">Just Now</span>
            </p>
          </div>
        </div>

        {/* Metric 2: Road Surface Integrity */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between relative">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Road Surface Degradation index
              </span>
              <span className="p-1.5 rounded-lg bg-amber-50 text-amber-600">
                <Activity className="w-4 h-4" />
              </span>
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">
                {currentData.surfaceRisk}%
              </h3>
              <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-sm ${
                currentData.surfaceRisk > 70 ? 'bg-red-50 text-red-700' : 'bg-slate-100 text-slate-600'
              }`}>
                {currentData.surfaceRisk > 70 ? 'VULNERABLE' : 'MODERATE'}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              Measures asphalt fatigue rate forecast under simulated heavy vehicle thermal expansions.
            </p>
          </div>

          <div className="mt-4">
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-amber-500 h-full rounded-full transition-all duration-700" 
                style={{ width: `${currentData.surfaceRisk}%` }}
              />
            </div>
            <p className="text-[9px] text-slate-400 mt-1.5">
              Hotspots detected: <span className="font-semibold text-slate-600">2 Zones listed below</span>
            </p>
          </div>
        </div>

        {/* Metric 3: Street Light grid load */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between relative">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Electrical Grid Outage Likelihood
              </span>
              <span className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
                <Zap className="w-4 h-4" />
              </span>
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">
                {currentData.lightingRisk}%
              </h3>
              <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-sm ${
                currentData.lightingRisk > 70 ? 'bg-red-50 text-red-700' : 'bg-slate-100 text-slate-600'
              }`}>
                {currentData.lightingRisk > 70 ? 'CRITICAL LOAD' : 'MODERATE'}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              Correlates active darkness/blind corner reports with peak load usage times.
            </p>
          </div>

          <div className="mt-4">
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-500 h-full rounded-full transition-all duration-700" 
                style={{ width: `${currentData.lightingRisk}%` }}
              />
            </div>
            <p className="text-[9px] text-slate-400 mt-1.5">
              Transformer Load Index: <span className="font-semibold text-slate-600">Dynamic Peak</span>
            </p>
          </div>
        </div>

      </div>

      {/* TWO COLUMNS: SCENARIO SANDBOX (LEFT) & PREDICTIVE ACTIONS (RIGHT) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN (lg:col-span-5): Dynamic Climate & Public Load Stress Simulator */}
        <div className="lg:col-span-5 bg-white border border-slate-100 p-5 rounded-2xl shadow-sm space-y-4">
          <div>
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-emerald-600" />
              Stress Test Scenario Simulator
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Select an environmental hazard scenario to update predictive algorithms dynamically.
            </p>
          </div>

          {/* Scenario Buttons list */}
          <div className="space-y-2.5">
            {SCENARIOS.map((sc) => {
              const isSelected = selectedScenario === sc.id;
              return (
                <button
                  key={sc.id}
                  onClick={() => setSelectedScenario(sc.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-50/40 border-emerald-500 shadow-xs ring-1 ring-emerald-500/10'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200/80'
                  }`}
                >
                  <span className="p-2 rounded-xl bg-white border border-slate-200/40 shrink-0 shadow-xs">
                    {sc.icon}
                  </span>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-extrabold text-slate-800">{sc.name}</span>
                      <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded-sm uppercase ${sc.impactColor}`}>
                        {sc.impactLevel} Impact
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">{sc.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Action Trigger button */}
          <button
            onClick={handleRunSimulation}
            disabled={isSimulating}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer ${
              isSimulating
                ? 'bg-slate-900 border border-slate-800 text-white animate-pulse'
                : 'bg-slate-900 hover:bg-slate-800 border border-slate-900 text-white'
            }`}
          >
            {isSimulating ? (
              <>
                <svg className="animate-spin h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Recalculating neural grid weights...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Run Risk Projection Simulation</span>
              </>
            )}
          </button>

          {/* Simulated GIS Geo Hotspots list */}
          <div className="bg-slate-950 p-4 rounded-xl text-white space-y-3">
            <span className="block text-[9px] uppercase font-bold text-slate-500 tracking-wider">
              Predicted Geo-Spatial Hotspots (Active Scenario)
            </span>

            <div className="space-y-2">
              {currentData.hotspots.map((hs, i) => (
                <div key={i} className="flex items-center justify-between border-b border-slate-900 pb-2 last:border-b-0 last:pb-0">
                  <div>
                    <span className="block text-xs font-bold text-slate-200">{hs.label}</span>
                    <span className="block text-[9px] text-slate-400">Position grid locked: {hs.lat}N, {hs.lng}E</span>
                  </div>
                  <span className="text-[10px] bg-red-950 text-red-400 border border-red-900/60 font-mono px-2 py-0.5 rounded font-extrabold">
                    {hs.risk}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (lg:col-span-7): PRE-EMPTIVE DISPATCH PLAN */}
        <div className="lg:col-span-7 bg-white border border-slate-100 p-5 rounded-2xl shadow-sm space-y-4">
          <div>
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-emerald-600" />
              Proactive Pre-emptive Tasks (Dispatch Recommendations)
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              These pre-emptive actions avoid high-cost repair tickets by tackling degradation early.
            </p>
          </div>

          <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100 text-[11px] text-emerald-900 flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold">AI Vulnerability Prediction Block:</span>
              <p className="text-slate-600 mt-0.5">
                Calculated high exposure corridor centering <span className="underline font-bold text-emerald-900">{currentData.vulnerableZone}</span>. It is recommended to dispatch specialized cleaning rigs immediately.
              </p>
            </div>
          </div>

          {/* Recommendation list */}
          <div className="space-y-3">
            {currentData.recommendations.map((rec) => (
              <div 
                key={rec.id} 
                className="border border-slate-100 rounded-xl p-4 hover:border-slate-200 transition-all bg-white shadow-xs"
              >
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <span className="text-xs font-black text-slate-800 block">
                      {rec.task}
                    </span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5 font-semibold">
                      📍 Targeted Ward: <span className="text-slate-600">{rec.ward}</span>
                    </span>
                  </div>
                  <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                    rec.urgency === 'Immediate'
                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}>
                    {rec.urgency} Action
                  </span>
                </div>

                <div className="mt-3 bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex items-center justify-between">
                  <div className="text-[10px] text-slate-500 font-semibold leading-relaxed">
                    <span className="font-black text-slate-600 uppercase tracking-wide block text-[8px]">Preventive Impact score</span>
                    {rec.impactScore}
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md uppercase tracking-wider block">
                      {rec.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Historical trend charts simulated natively with clear columns */}
          <div className="border border-slate-100 rounded-xl p-4 space-y-3">
            <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
              SLA Resolution Lead Time Trend Forecast (Weeks)
            </span>

            <div className="h-28 flex items-end justify-between gap-1 pt-4">
              {[
                { week: 'Wk 24', current: 18, predicted: 14 },
                { week: 'Wk 25', current: 15, predicted: 12 },
                { week: 'Wk 26 (Current)', current: 12, predicted: 9, active: true },
                { week: 'Wk 27 (Forecast)', current: 0, predicted: 7 },
                { week: 'Wk 28 (Forecast)', current: 0, predicted: 6 }
              ].map((item, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex items-end justify-center gap-1 h-20">
                    {/* Actual */}
                    {item.current > 0 && (
                      <div 
                        className={`w-3.5 rounded-t-xs ${item.active ? 'bg-slate-600' : 'bg-slate-400'}`}
                        style={{ height: `${(item.current / 20) * 100}%` }}
                        title={`Actual Turnaround: ${item.current} Hrs`}
                      />
                    )}
                    {/* Predicted AI */}
                    <div 
                      className="w-3.5 bg-emerald-500 rounded-t-xs"
                      style={{ height: `${(item.predicted / 20) * 100}%` }}
                      title={`AI Predicted: ${item.predicted} Hrs`}
                    />
                  </div>
                  <span className="text-[8px] font-bold text-slate-400 mt-2 whitespace-nowrap">{item.week}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-4 text-[9px] font-bold text-slate-400 pt-1">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-slate-400 rounded-xs inline-block"></span>
                Actual Avg SLA Time
              </span>
              <span className="flex items-center gap-1 text-emerald-600">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-xs inline-block"></span>
                AI Pre-emptive Target Forecast
              </span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
