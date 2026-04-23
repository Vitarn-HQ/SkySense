import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plane, Cloud, Wind, Thermometer, Activity, AlertTriangle, MapPin, Radio } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'
import axios from 'axios'

const API_URL = 'http://localhost:8010'

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [aircraft, setAircraft] = useState([])
  const [alerts, setAlerts] = useState([])
  const [selectedAircraft, setSelectedAircraft] = useState(null)

  useEffect(() => {
    fetchWeatherData()
    fetchAircraft()
    fetchAlerts()
  }, [])

  const fetchWeatherData = async () => {
    try {
      const response = await axios.get(`${API_URL}/weather`)
      setWeatherData(response.data)
    } catch (error) {
      console.error('Failed to fetch weather:', error)
    }
  }

  const fetchAircraft = async () => {
    try {
      const response = await axios.get(`${API_URL}/aircraft`)
      setAircraft(response.data)
    } catch (error) {
      console.error('Failed to fetch aircraft:', error)
    }
  }

  const fetchAlerts = async () => {
    try {
      const response = await axios.get(`${API_URL}/alerts`)
      setAlerts(response.data)
    } catch (error) {
      console.error('Failed to fetch alerts:', error)
    }
  }

  const radarData = [
    { subject: 'Wind', A: 120, B: 110, fullMark: 150 },
    { subject: 'Visibility', A: 98, B: 130, fullMark: 150 },
    { subject: 'Cloud Cover', A: 86, B: 130, fullMark: 150 },
    { subject: 'Precipitation', A: 99, B: 140, fullMark: 150 },
    { subject: 'Turbulence', A: 85, B: 90, fullMark: 150 },
    { subject: 'Icing', A: 65, B: 85, fullMark: 150 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-cyan-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Plane className="w-8 h-8 text-cyan-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              SkySense
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Radio className="w-4 h-4 text-cyan-400" />
            <span>Aviation Telemetry</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Weather Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Wind className="w-5 h-5 text-cyan-400" />
              <span className="text-gray-400 text-sm">Wind Speed</span>
            </div>
            <p className="text-3xl font-bold text-cyan-400">{weatherData?.wind_speed || 0} kt</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Cloud className="w-5 h-5 text-blue-400" />
              <span className="text-gray-400 text-sm">Visibility</span>
            </div>
            <p className="text-3xl font-bold text-blue-400">{weatherData?.visibility || 0} nm</p>
          </div>
          <div className="bg-gradient-to-br from-sky-500/10 to-sky-500/5 border border-sky-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Thermometer className="w-5 h-5 text-sky-400" />
              <span className="text-gray-400 text-sm">Temperature</span>
            </div>
            <p className="text-3xl font-bold text-sky-400">{weatherData?.temperature || 0}°C</p>
          </div>
          <div className="bg-gradient-to-br from-indigo-500/10 to-indigo-500/5 border border-indigo-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-5 h-5 text-indigo-400" />
              <span className="text-gray-400 text-sm">Pressure</span>
            </div>
            <p className="text-3xl font-bold text-indigo-400">{weatherData?.pressure || 0} hPa</p>
          </div>
        </motion.div>

        {/* Aircraft Tracking */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-cyan-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-cyan-400">Active Aircraft</h2>
          <div className="space-y-4">
            {aircraft.map((ac) => (
              <motion.div
                key={ac.id}
                whileHover={{ scale: 1.01 }}
                className="bg-[#0a0a0f]/50 border border-cyan-500/20 rounded-xl p-6 cursor-pointer hover:border-cyan-500/40 transition-colors"
                onClick={() => setSelectedAircraft(ac)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Plane className="w-5 h-5 text-cyan-400" />
                      <span className="font-semibold">{ac.callsign}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${ac.status === 'in-flight' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {ac.status}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">{ac.type} • {ac.origin} → {ac.destination}</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-sm text-gray-400">Altitude</p>
                    <p className="text-2xl font-bold text-cyan-400">{ac.altitude} ft</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${ac.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-400">{ac.progress}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Weather Radar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-cyan-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-cyan-400">Weather Conditions Radar</h2>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1a1a2e" />
              <PolarAngleAxis dataKey="subject" stroke="#4a5568" />
              <PolarRadiusAxis stroke="#4a5568" />
              <Radar name="Current" dataKey="A" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.3} />
              <Radar name="Forecast" dataKey="B" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
              <Tooltip contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #06b6d4' }} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-cyan-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-cyan-400">Weather Alerts</h2>
          <div className="space-y-4">
            {alerts.map((alert, index) => (
              <div key={index} className="flex items-center gap-4 bg-[#0a0a0f]/50 rounded-lg p-4">
                <AlertTriangle className={`w-5 h-5 ${alert.severity === 'high' ? 'text-red-400' : 'text-yellow-400'}`} />
                <div className="flex-1">
                  <p className="font-semibold">{alert.title}</p>
                  <p className="text-sm text-gray-400">{alert.description}</p>
                </div>
                <span className="text-sm text-gray-400">{alert.time}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default App
