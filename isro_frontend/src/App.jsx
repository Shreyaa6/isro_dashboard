import React, { useState, useEffect } from 'react';
import { 
  Battery, Activity, Navigation, Camera, Map as MapIcon, 
  Zap, Download, Search, AlertTriangle, Play, Square, 
  RefreshCcw, Wifi, Maximize, Target, CheckCircle, XCircle,
  Crosshair, Radio, ShieldAlert, Thermometer, BarChart2
} from 'lucide-react';
import { LineChart, Line, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

const generateTelemetry = () => {
  return Array.from({ length: 20 }, (_, i) => ({
    time: i,
    alt: 15 + Math.sin(i / 2) * 5 + Math.random() * 2,
    vel: 5 + Math.cos(i / 3) * 2 + Math.random()
  }));
};

const TopBar = ({ mode, battery, connected }) => (
  <header className="top-bar panel">
    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
      <h1 style={{ color: 'var(--cotton)', fontSize: '1.5rem', letterSpacing: '4px' }}>TATTVA</h1>
      <div style={{ height: '30px', width: '1px', background: 'var(--maroon)' }}></div>
      <div style={{ display: 'flex', gap: '12px' }}>
        <div className="value-box" style={{ padding: '4px 12px', flexDirection: 'row', alignItems: 'center' }}>
          <span className={`status-indicator ${connected ? 'status-ok' : 'status-err'}`}></span>
          <span className="value-label" style={{ margin: 0 }}>{connected ? 'LINK SECURE' : 'LINK LOST'}</span>
        </div>
        <div className="value-box" style={{ padding: '4px 12px', flexDirection: 'row', alignItems: 'center' }}>
          <Radio size={14} color="var(--cotton-muted)" />
          <span className="value-label" style={{ margin: 0 }}>Ping: 24ms</span>
        </div>
      </div>
    </div>
    
    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
      <div className="value-box" style={{ padding: '6px 16px', flexDirection: 'row', alignItems: 'center', borderColor: mode === 'AUTO' ? 'var(--cherry-red)' : 'var(--glass-border)' }}>
        <span className="value-label" style={{ margin: 0, color: mode === 'AUTO' ? 'var(--cherry-red)' : 'var(--cotton)' }}>MODE: {mode}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Battery color={battery > 20 ? 'var(--status-ok)' : 'var(--status-err)'} />
        <span className="value-data">{battery}%</span>
      </div>
    </div>
  </header>
);

const LeftPanel = ({ setMode, mode, setConnected }) => {
  const [logs] = useState([
    { time: '14:24:02', msg: 'System initialized successfully', type: 'info' },
    { time: '14:24:05', msg: 'GNSS lock lost (expected)', type: 'warn' },
    { time: '14:24:10', msg: 'Switched to Visual Odometry', type: 'info' },
    { time: '14:25:00', msg: 'Mission started', type: 'info' },
    { time: '14:26:12', msg: 'Target detected at sector 4', type: 'success' },
  ]);

  return (
    <aside className="left-panel panel">
      {/* Control Panel */}
      <div style={{ marginBottom: '24px' }}>
        <div className="panel-header"><Navigation size={16}/> MISSION CONTROL</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button className="btn btn-primary" style={{ padding: '16px', fontSize: '1rem' }}>
            <Play size={18}/> START MISSION
          </button>
          <div className="card-grid-2">
            <button className="btn" onClick={() => setMode(m => m === 'AUTO' ? 'MANUAL' : 'AUTO')}>
              <RefreshCcw size={16}/> {mode === 'AUTO' ? 'TO MANUAL' : 'TO AUTO'}
            </button>
            <button className="btn">
              <RefreshCcw size={16} style={{transform:'rotate(180deg)'}}/> RTL (HOME)
            </button>
          </div>
          <button className="btn btn-danger" style={{ marginTop: '8px', border: '1px solid var(--status-err)', color: 'var(--status-err)' }} onClick={() => setConnected(false)}>
            <AlertTriangle size={16}/> ABORT / E-STOP
          </button>
        </div>
      </div>

      {/* Logs & Alerts */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
         <div className="panel-header" style={{ color: 'var(--status-warn)' }}><ShieldAlert size={16}/> SYSTEM LOGS</div>
         <div style={{ flex: 1, overflowY: 'auto' }}>
            {logs.map((log, i) => (
              <div key={i} className="log-entry">
                <span className="log-time">{log.time}</span>
                <span className="log-msg" style={{
                  color: log.type === 'warn' ? 'var(--status-warn)' : 
                         log.type === 'success' ? 'var(--status-ok)' : 'var(--cotton)'
                }}>{log.msg}</span>
              </div>
            ))}
         </div>
      </div>
    </aside>
  );
};

const CenterFeed = () => {
  const [cam, setCam] = useState('DOWNWARD');

  return (
    <main className="center-feed panel" style={{ padding: 0 }}>
      {/* Simulated Camera Feed */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.15, background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #fff 2px, #fff 4px)' }}></div>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle, transparent 20%, #000 120%)' }}></div>
      
      {/* Crosshair */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.5 }}>
        <Crosshair size={48} color="var(--cotton)" strokeWidth={1}/>
      </div>

      {/* Object Detection Overlay */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, yoyo: Infinity }}
        style={{
          position: 'absolute',
          top: '40%',
          left: '55%',
          width: '120px',
          height: '120px',
          border: '2px solid var(--status-ok)',
          background: 'rgba(80, 200, 120, 0.1)'
        }}
      >
        <div style={{ background: 'var(--status-ok)', color: '#000', padding: '2px 6px', fontSize: '10px', fontWeight: 'bold', display: 'inline-block' }}>
          TARGET [0.94]
        </div>
      </motion.div>

      {/* Camera Controls Overlay */}
      <div style={{ position: 'absolute', top: '24px', left: '24px', display: 'flex', gap: '12px' }}>
        <div className="value-box" style={{ background: 'rgba(27,23,23,0.8)', padding: '6px 12px', border: '1px solid var(--maroon)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--cherry-red)', fontWeight: 'bold', letterSpacing: '1px' }}>REC 00:14:02</span>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: '24px', right: '24px', display: 'flex', gap: '12px' }}>
        <button className="btn" style={{ background: 'rgba(27,23,23,0.8)' }} onClick={() => setCam(c => c === 'FRONT' ? 'DOWNWARD' : 'FRONT')}>
          <Camera size={16}/> {cam} CAM
        </button>
        <button className="btn" style={{ background: 'rgba(27,23,23,0.8)' }}>
          <Maximize size={16}/> SNAPSHOT
        </button>
      </div>

      {/* Debug Overlay */}
      <div style={{ position: 'absolute', top: '24px', right: '24px', textAlign: 'right', fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: 'var(--status-warn)', opacity: 0.8 }}>
        <p>FPS: 59.9</p>
        <p>LAT: 12ms</p>
        <p>RES: 1080p</p>
      </div>
    </main>
  );
};

const RightPanel = () => {
  const [data, setData] = useState(generateTelemetry());

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev.slice(1)];
        const last = newData[newData.length - 1];
        newData.push({
          time: last.time + 1,
          alt: last.alt + (Math.random() - 0.5),
          vel: last.vel + (Math.random() - 0.5) * 2
        });
        return newData;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside className="right-panel panel">
      {/* Telemetry */}
      <div style={{ marginBottom: '16px' }}>
        <div className="panel-header"><Activity size={16}/> REAL-TIME TELEMETRY</div>
        <div className="card-grid-2">
          <div className="value-box">
            <span className="value-label">Altitude (Z)</span>
            <span className="value-data mono" style={{ color: 'var(--cotton)' }}>14.2 m</span>
          </div>
          <div className="value-box">
            <span className="value-label">Velocity (xy)</span>
            <span className="value-data mono" style={{ color: 'var(--cotton)' }}>5.8 m/s</span>
          </div>
          <div className="value-box">
            <span className="value-label">Position X</span>
            <span className="value-data mono">142.50</span>
          </div>
          <div className="value-box">
            <span className="value-label">Position Y</span>
            <span className="value-data mono">-45.20</span>
          </div>
        </div>
        <div style={{ height: '80px', marginTop: '16px' }}>
           <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <Line type="monotone" dataKey="alt" stroke="var(--cherry-red)" strokeWidth={2} dot={false} isAnimationActive={false} />
              <YAxis domain={['auto', 'auto']} hide />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Map visualization */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header"><MapIcon size={16}/> ARENA MAPPING</div>
        <div style={{ flex: 1, background: 'rgba(0,0,0,0.3)', borderRadius: '8px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
          {/* Simple grid bg */}
          <div style={{ width: '100%', height: '100%', backgroundSize: '20px 20px', backgroundImage: 'linear-gradient(to right, rgba(237, 235, 221, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(237, 235, 221, 0.05) 1px, transparent 1px)' }}>
            
            {/* Base Station */}
            <div style={{ position: 'absolute', bottom: '20px', left: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: '12px', height: '12px', background: 'var(--cotton)', borderRadius: '2px' }}></div>
              <span style={{ fontSize: '9px', marginTop: '4px', color: 'var(--cotton-muted)' }}>BASE</span>
            </div>

            {/* Drone Position */}
            <motion.div 
              animate={{ x: [0, 10, 5, 0], y: [0, -10, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              style={{ position: 'absolute', top: '40%', right: '30%', color: 'var(--cherry-red)' }}
            >
               <Navigation size={18} style={{ transform: 'rotate(45deg)' }} fill="var(--maroon)" />
               <div style={{ width: '40px', height: '40px', border: '1px dashed var(--cherry-red)', borderRadius: '50%', position: 'absolute', top: -11, left: -11, opacity: 0.4 }}></div>
            </motion.div>

            {/* Target Placed */}
            <div style={{ position: 'absolute', top: '20%', right: '20%' }}>
               <Target size={14} color="var(--status-ok)" />
            </div>
            
          </div>
        </div>
      </div>
    </aside>
  );
};

const BottomPanel = () => {
  return (
    <div className="bottom-panel">
      {/* Docking & Charging */}
      <div className="panel">
        <div className="panel-header"><Zap size={16}/> DOCKING & POWER</div>
        <div className="card-grid-2">
          <div className="value-box" style={{ background: 'rgba(237, 235, 221, 0.05)' }}>
             <span className="value-label">Docked</span>
             <span className="value-data" style={{ color: 'var(--status-err)' }}>NO</span>
          </div>
          <div className="value-box" style={{ background: 'rgba(237, 235, 221, 0.05)' }}>
             <span className="value-label">Charging</span>
             <span className="value-data" style={{ color: 'var(--status-err)' }}>NO</span>
          </div>
        </div>
        <div style={{ marginTop: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span className="value-label">Batt Temp</span>
            <span className="value-label">Use Rate</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--cotton)', fontFamily: 'JetBrains Mono', fontSize: '0.85rem' }}>
            <span><Thermometer size={14} style={{display:'inline', verticalAlign:'sub'}}/> 34°C</span>
            <span>2.1 A/min</span>
          </div>
        </div>
      </div>

      {/* Data Transfer */}
      <div className="panel">
        <div className="panel-header"><Download size={16}/> SYNC PROTOCOL</div>
        <div className="card-grid-2">
          <div className="value-box">
             <span className="value-label">Images Sync'd</span>
             <span className="value-data mono" style={{ color: 'var(--cotton)' }}>4 / 4</span>
          </div>
          <div className="value-box">
             <span className="value-label">Log Packets</span>
             <span className="value-data mono" style={{ color: 'var(--cotton)' }}>128 kb</span>
          </div>
        </div>
        <div style={{ marginTop: '16px' }}>
           <div style={{ width: '100%', height: '4px', background: 'var(--glass-border)', borderRadius: '2px', overflow: 'hidden' }}>
             <div style={{ width: '100%', height: '100%', background: 'var(--status-ok)' }}></div>
           </div>
           <p style={{ fontSize: '0.7rem', color: 'var(--status-ok)', marginTop: '6px', textAlign: 'right' }}>Transfer Complete</p>
        </div>
      </div>

      {/* Image Validation */}
      <div className="panel">
        <div className="panel-header"><Search size={16}/> TARGET VALIDATION</div>
        <div style={{ display: 'flex', gap: '12px', flex: 1 }}>
          <div style={{ flex: 1, background: '#000', border: '1px solid var(--cherry-red)', borderRadius: '6px', position: 'relative' }}>
             <span style={{ position: 'absolute', top: 4, left: 4, fontSize: '0.6rem', color: 'var(--cherry-red)', background: 'rgba(0,0,0,0.8)', padding: '2px 4px' }}>SEED</span>
             {/* Fake seed img */}
             <div style={{ width: '100%', height: '100%', background: 'radial-gradient(circle at center, rgba(129,1,0,0.2), transparent)'}}></div>
          </div>
          <div style={{ flex: 1, background: '#000', border: '1px solid var(--status-ok)', borderRadius: '6px', position: 'relative' }}>
             <span style={{ position: 'absolute', top: 4, left: 4, fontSize: '0.6rem', color: 'var(--status-ok)', background: 'rgba(0,0,0,0.8)', padding: '2px 4px' }}>CAPTURED</span>
             <div style={{ width: '100%', height: '100%', background: 'radial-gradient(circle at center, rgba(80,200,120,0.1), transparent)'}}></div>
             <div style={{ position: 'absolute', bottom: 4, right: 4 }}><CheckCircle size={14} color="var(--status-ok)" /></div>
          </div>
        </div>
      </div>

      {/* Mission Tracker */}
      <div className="panel">
        <div className="panel-header"><BarChart2 size={16}/> SORTIE TRACKER</div>
        <div className="card-grid-2">
          <div className="value-box">
             <span className="value-label">Sorties Run</span>
             <span className="value-data mono" style={{ color: 'var(--cotton)' }}>03</span>
          </div>
          <div className="value-box">
             <span className="value-label">Avg Time</span>
             <span className="value-data mono" style={{ color: 'var(--cotton)' }}>04:12</span>
          </div>
          <div className="value-box">
             <span className="value-label" style={{ color: 'var(--status-ok)' }}>Successes</span>
             <span className="value-data mono" style={{ color: 'var(--cotton)' }}>02</span>
          </div>
          <div className="value-box">
             <span className="value-label" style={{ color: 'var(--status-err)' }}>Failures</span>
             <span className="value-data mono" style={{ color: 'var(--cotton)' }}>01</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [mode, setMode] = useState('AUTO');
  const [battery, setBattery] = useState(84);
  const [connected, setConnected] = useState(true);

  return (
    <div className="dashboard-container">
      <TopBar mode={mode} battery={battery} connected={connected} />
      <LeftPanel setMode={setMode} mode={mode} setConnected={setConnected} />
      <CenterFeed />
      <RightPanel />
      <BottomPanel />
    </div>
  );
}
