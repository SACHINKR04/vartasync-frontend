"use client"

import { useState, useEffect, useRef } from "react"
import { LayoutDashboard, Radio, Users, TrendingUp, AlertTriangle, GitBranch, Phone, Check, AlertCircle, Flame, Snowflake, Info, LogOut, MessageSquare, Bot, ChevronDown, Calendar, Filter, Mic, Paperclip, Smile, Plus, PhoneOff, MessageCircle, Clock, UserPlus, MoreHorizontal, Volume2, CheckCircle2, Bell, X, User, BarChart3 } from "lucide-react"

interface DashboardProps {
  onLogout?: () => void
}

type V = "dash" | "live"
type F = "all" | "hot" | "warm" | "cold"
type Lead = {
  id: number
  n: string
  s: number
  t: "hot" | "warm" | "cold"
  lang: string
  co: string
  dur: string
  reason: string
  avatar: string
  signals: string[]
  rec: string
  msgs: { r: "ai" | "user"; t: string; time: string }[]
}

const initialLeads: Lead[] = [
  { id: 6, n: "Sachin", s: 92, t: "hot", lang: "English", co: "TechStartup", dur: "05:12", reason: "Very high intent, wants API access immediately.", avatar: "S", signals: ["API access requested", "High budget", "Immediate timeline"], rec: "Close the deal. Provide API keys.",
    msgs: [
      { r: "ai", t: "Hello Sachin, this is Sarvam. You reached out regarding our enterprise API access.", time: "02:10 PM" },
      { r: "user", t: "Yes, we need to integrate your voice agents into our CRM today. What's the cost?", time: "02:11 PM" },
      { r: "ai", t: "Our enterprise API package starts at ₹7,500/month for up to 10,000 requests.", time: "02:12 PM" },
      { r: "user", t: "That's perfect. Can you send the payment link?", time: "02:13 PM" }
    ]
  },
  { id: 1, n: "Arjun Mehta", s: 87, t: "hot", lang: "Hinglish", co: "TechCorp", dur: "02:46", reason: "Strong buying signals, requested pricing tiers.", avatar: "AM", signals: ["Asked pricing questions", "Positive response sentiment", "Long interaction duration", "Requested product details", "High voice engagement"], rec: "High conversion probability. Human takeover recommended.",
    msgs: [
      { r: "ai", t: "Namaste Arjun! Sarvam here. Aapne enterprise AI solutions ki pricing request ki thi.", time: "10:32 AM" },
      { r: "user", t: "Haan, hume 50 agents ke liye bulk license chahiye. Cost kya hogi?", time: "10:32 AM" },
      { r: "ai", t: "50 agents ke liye humara Enterprise plan ₹24,999/month hai, jisme unlimited minutes aur custom integrations shamil hain.", time: "10:33 AM" },
      { r: "user", t: "Sounds good. Kya hum agle hafte ek pilot start kar sakte hain?", time: "10:34 AM" }
    ]
  },
  { id: 2, n: "Priya Sharma", s: 72, t: "warm", lang: "Hinglish", co: "FinServe", dur: "02:15", reason: "High engagement, asked about enterprise features.", avatar: "PS", signals: ["Interested but hesitant", "Asked general questions", "Medium engagement", "Comparing competitors"], rec: "Nurture required. Provide competitor comparison docs.",
    msgs: [
      { r: "ai", t: "Hello Priya, Sarvam calling regarding aapki ₹5 Lakhs ki personal loan inquiry.", time: "10:15 AM" },
      { r: "user", t: "Hi, yes. Interest rate kya chal raha hai abhi?", time: "10:15 AM" },
      { r: "ai", t: "Aapke excellent credit score ke basis pe, hum aapko 10.5% p.a. ka special rate offer kar sakte hain, zero processing fees ke sath.", time: "10:16 AM" },
      { r: "user", t: "Okay, mujhe apna current bank check karne dijiye, phir main batati hoon.", time: "10:17 AM" }
    ]
  },
  { id: 3, n: "Vikram Singh", s: 58, t: "warm", lang: "English", co: "RetailMax", dur: "01:34", reason: "Interested but raised timing concerns.", avatar: "VS", signals: ["Budget approved", "Timing objection raised", "Needs follow-up"], rec: "Schedule follow-up call for next quarter.",
    msgs: [
      { r: "ai", t: "Hi Vikram, Sarvam here. Are you still interested in the commercial office space in Cyber City?", time: "01:30 PM" },
      { r: "user", t: "Yes, but rent thoda high lag raha hai. Is it negotiable?", time: "01:31 PM" },
      { r: "ai", t: "The asking rent is ₹1.2L per month. Agar aap 3-year lease sign karte hain, we can finalize it at ₹1.05L.", time: "01:32 PM" },
      { r: "user", t: "Let me discuss this with my partners aur main aapko call back karta hoon.", time: "01:33 PM" }
    ]
  },
  { id: 4, n: "Neha Gupta", s: 45, t: "cold", lang: "Hinglish", co: "CloudNet", dur: "01:02", reason: "High engagement time, but raised budget objections.", avatar: "NG", signals: ["Low engagement", "Short responses", "No pricing interest"], rec: "Drop to automated email nurturing sequence.",
    msgs: [
      { r: "ai", t: "Namaste Neha ji, main Sarvam baat kar raha hoon health insurance desk se. Kya aapke paas 2 minute hain?", time: "11:00 AM" },
      { r: "user", t: "Main abhi busy hoon, aur mere paas pehle se corporate insurance hai.", time: "11:01 AM" },
      { r: "ai", t: "Main samajh sakta hoon. Ek ₹10 Lakhs ka top-up cover sirf ₹450/month mein milta hai. Kya main details email kar doon?", time: "11:01 AM" },
      { r: "user", t: "Nahi, abhi rehne dijiye.", time: "11:02 AM" }
    ]
  },
  { id: 5, n: "Mohit Bansal", s: 32, t: "cold", lang: "English", co: "EduLearn", dur: "00:58", reason: "Explicitly stated no current need, short responses.", avatar: "MB", signals: ["Negative sentiment", "Conversation dropped early", "Explicit rejection"], rec: "Remove from active pipeline.",
    msgs: [
      { r: "ai", t: "Namaskara Mohit, this is Sarvam. You downloaded our brochure for the Data Science Masterclass.", time: "04:45 PM" },
      { r: "user", t: "Houdhu, but fees thumba jaasti ide (it's too expensive).", time: "04:46 PM" },
      { r: "ai", t: "We currently have a scholarship offering the entire course for ₹15,000 instead of ₹40,000. Idhu okay na?", time: "04:46 PM" },
      { r: "user", t: "Illa, I am not looking for any courses right now. Beda.", time: "04:47 PM" }
    ]
  },
]

const objs = [
  { n: "Existing Broker", st: "resolved" },
  { n: "No Contacts", st: "resolved" },
  { n: "Support", st: "resolved" },
  { n: "Trust", st: "resolved" },
  { n: "Delay", st: "pending" },
  { n: "Pricing", st: "pending" },
]

function Spark() {
  return (
    <svg viewBox="0 0 120 40" className="h-10 w-full">
      <defs>
        <linearGradient id="spg" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00ff88" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#00ff88" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#00ff88" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <path d="M0,30 Q15,28 30,22 T60,18 T90,12 T120,8" fill="none" stroke="url(#spg)" strokeWidth="3" />
      <path d="M0,32 Q15,30 30,24 T60,20 T90,14 T120,10" fill="none" stroke="#00ff88" strokeWidth="1.5" strokeOpacity="0.4" />
    </svg>
  )
}

function Gauge({ v }: { v: number }) {
  const r = 70
  const c = 2 * Math.PI * r
  const o = c - (v / 100) * c
  return (
    <div className="relative flex items-center justify-center">
      <svg width="180" height="180" className="-rotate-90">
        <circle cx="90" cy="90" r={r} fill="none" stroke="#1a1a24" strokeWidth="12" />
        <circle cx="90" cy="90" r={r} fill="none" stroke="url(#gg)" strokeWidth="12" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={o} className="transition-all duration-1000" style={{ filter: "drop-shadow(0 0 8px #00ff88)" }} />
        <defs>
          <linearGradient id="gg" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00ff88" />
            <stop offset="100%" stopColor="#00cc6a" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-5xl font-bold text-[#00ff88]" style={{ textShadow: "0 0 20px rgba(0,255,136,0.5)" }}>{v}%</span>
        <span className="text-sm text-[#6b6b7b]">Conversion</span>
      </div>
    </div>
  )
}

function Wave() {
  const [bars, setBars] = useState<{h: string, a: string, o: number}[]>([])
  useEffect(() => {
    setBars([...Array(12)].map(() => ({
      h: `${Math.random() * 16 + 8}px`,
      a: `pulse ${0.5 + Math.random() * 0.5}s ease-in-out infinite`,
      o: 0.5 + Math.random() * 0.5
    })))
  }, [])

  return (
    <div className="flex items-center gap-1">
      {(bars.length ? bars : [...Array(12)].map(() => ({ h: "16px", a: "pulse 0.75s ease-in-out infinite", o: 0.75 }))).map((b, i) => (
        <div key={i} className="w-1 rounded-full bg-[#00ff88]" style={{ height: b.h, animation: b.a, opacity: b.o }} />
      ))}
    </div>
  )
}

function ConversionChart() {
  const pts = [35, 42, 48, 55, 58, 72, 75]
  const days = ["May 8", "May 9", "May 10", "May 11", "May 12", "May 13", "May 14"]
  const w = 500, h = 200, px = w / (pts.length - 1), py = h / 100
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${i * px},${h - p * py}`).join(" ")
  const areaPath = `${path} L${w},${h} L0,${h} Z`
  return (
    <svg viewBox={`0 0 ${w + 60} ${h + 40}`} className="h-full w-full">
      <defs>
        <linearGradient id="chartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00ff88" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#00ff88" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 25, 50, 75, 100].map((v) => (
        <g key={v}>
          <line x1="40" y1={h - v * py} x2={w + 40} y2={h - v * py} stroke="#2a2a3a" strokeWidth="1" />
          <text x="30" y={h - v * py + 4} fill="#6b6b7b" fontSize="11" textAnchor="end">{v}%</text>
        </g>
      ))}
      <g transform="translate(40, 0)">
        <path d={areaPath} fill="url(#chartGrad)" />
        <path d={path} fill="none" stroke="#00ff88" strokeWidth="3" style={{ filter: "drop-shadow(0 0 6px #00ff88)" }} />
        {pts.map((p, i) => (
          <circle key={i} cx={i * px} cy={h - p * py} r="6" fill="#00ff88" stroke="#0a0a0f" strokeWidth="2" style={{ filter: "drop-shadow(0 0 4px #00ff88)" }} />
        ))}
        <g transform={`translate(${4 * px - 40}, ${h - pts[4] * py - 50})`}>
          <rect x="0" y="0" width="90" height="40" rx="6" fill="#1a1a24" stroke="#2a2a3a" />
          <text x="10" y="16" fill="#6b6b7b" fontSize="10">May 12, 2024</text>
          <text x="10" y="32" fill="#00ff88" fontSize="16" fontWeight="bold">72%</text>
        </g>
      </g>
      {days.map((d, i) => (
        <text key={d} x={40 + i * px} y={h + 25} fill="#6b6b7b" fontSize="11" textAnchor="middle">{d}</text>
      ))}
    </svg>
  )
}

function IndiaMap() {
  const states = [
    { n: "Maharashtra", v: 1248, c: "#2d6b3f" },
    { n: "Uttar Pradesh", v: 1034, c: "#3d8a4d" },
    { n: "Karnataka", v: 932, c: "#4d9a5d" },
    { n: "Tamil Nadu", v: 812, c: "#6ab867" },
    { n: "Gujarat", v: 728, c: "#c4a332" },
    { n: "West Bengal", v: 645, c: "#c4a332" },
    { n: "Rajasthan", v: 532, c: "#d4943a" },
    { n: "Others", v: 1256, c: "#3d8a4d" },
  ]
  return (
    <div className="flex flex-col sm:flex-row gap-6 md:gap-8 items-center w-full">
      <div className="relative w-full sm:w-1/2 flex justify-center flex-shrink-0">
        <img src="/india-map.png" alt="India Map" className="h-48 sm:h-56 w-auto object-contain" style={{ filter: "drop-shadow(0 0 8px rgba(0,255,136,0.1))" }} />
      </div>
      <div className="flex-1 w-full space-y-3 min-w-0">
        {states.map((s) => (
          <div key={s.n} className="flex items-center justify-between text-sm w-full">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-2.5 w-2.5 flex-shrink-0 rounded-full" style={{ backgroundColor: s.c }} />
              <span className="text-[#e5e5e5] truncate">{s.n}</span>
            </div>
            <span className="font-medium text-[#e5e5e5] tabular-nums flex-shrink-0 ml-3">{s.v.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DashWave() {
  const [bars, setBars] = useState<{h: string, o: number, a: string}[]>([])
  useEffect(() => {
    setBars([...Array(20)].map(() => ({
      h: `${2 + Math.random() * 12}px`,
      o: 0.4 + Math.random() * 0.6,
      a: `pulse ${0.3 + Math.random() * 0.4}s ease-in-out infinite`
    })))
  }, [])

  return (
    <div className="flex h-4 items-center gap-px">
      {(bars.length ? bars : [...Array(20)].map(() => ({ h: "8px", o: 0.7, a: "pulse 0.5s ease-in-out infinite" }))).map((b, i) => (
        <div key={i} className="w-0.5 rounded-full bg-[#00ff88]" style={{ height: b.h, opacity: b.o, animation: b.a }} />
      ))}
    </div>
  )
}

function DashView({ setVw, leads }: { setVw: (v: V) => void, leads: Lead[] }) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-5 backdrop-blur-xl">
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#00ff88]" />
            <span className="text-sm text-[#6b6b7b]">Conversion Rate</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-4xl font-bold text-[#00ff88]" style={{ textShadow: "0 0 20px rgba(0,255,136,0.4)" }}>87%</span>
              <p className="mt-1 text-xs text-[#00ff88]">+12% this week</p>
            </div>
            <div className="relative h-16 w-16">
              <svg viewBox="0 0 60 60" className="h-full w-full -rotate-90">
                <circle cx="30" cy="30" r="24" fill="none" stroke="#1a1a24" strokeWidth="6" />
                <circle cx="30" cy="30" r="24" fill="none" stroke="#00ff88" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${87 * 1.51} 151`} style={{ filter: "drop-shadow(0 0 4px #00ff88)" }} />
              </svg>
              <TrendingUp className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 text-[#00ff88]" />
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-5 backdrop-blur-xl">
          <div className="mb-3 flex items-center gap-2">
            <Phone className="h-4 w-4 text-[#00ff88]" />
            <span className="text-sm text-[#6b6b7b]">Total Calls</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-4xl font-bold text-[#e5e5e5]">1,248</span>
              <p className="mt-1 text-xs text-[#00ff88]">+18.7% this week</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2a2a3a] bg-[#1a1a24]">
              <Phone className="h-5 w-5 text-[#00ff88]" />
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-5 backdrop-blur-xl">
          <div className="mb-3 flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#00ff88]" />
            <span className="text-sm text-[#6b6b7b]">Avg. Call Duration</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-4xl font-bold text-[#e5e5e5]">02:46</span>
              <p className="mt-1 text-xs text-[#00ff88]">+6.2% this week</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2a2a3a] bg-[#1a1a24]">
              <Clock className="h-5 w-5 text-[#00ff88]" />
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-5 backdrop-blur-xl">
          <div className="mb-3 flex items-center gap-2">
            <Check className="h-4 w-4 text-[#00ff88]" />
            <span className="text-sm text-[#6b6b7b]">Converted Calls</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-4xl font-bold text-[#e5e5e5]">1,085</span>
              <p className="mt-1 text-xs text-[#00ff88]">+15.3% this week</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2a2a3a] bg-[#1a1a24]">
              <Check className="h-5 w-5 text-[#00ff88]" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_380px] gap-5">
        <div className="rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-5 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#00ff88]" />
              <h3 className="font-semibold text-[#e5e5e5]">Conversion Rate Overview</h3>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-[#2a2a3a] bg-[#1a1a24] px-3 py-1.5 text-xs text-[#6b6b7b]">
              This Week
              <ChevronDown className="h-3 w-3" />
            </div>
          </div>
          <div className="h-56">
            <ConversionChart />
          </div>
        </div>
        <div className="rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-5 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Radio className="h-4 w-4 text-[#00ff88]" />
              <h3 className="font-semibold text-[#e5e5e5]">Live Call Pipeline</h3>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-[#00ff88]" />
              <span className="text-sm text-[#00ff88]">Live</span>
            </div>
          </div>
          <p className="mb-4 text-xl font-bold text-[#e5e5e5]">Active Leads: <span className="text-[#00ff88]">3</span></p>
          <div className="mb-4 space-y-2">
            {leads.slice(0, 3).map((l) => (
              <div key={l.id} className="flex items-center gap-3 rounded-lg border border-[#2a2a3a]/50 bg-[#1a1a24]/60 p-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#2a2a3a] to-[#1a1a24]">
                  <span className="text-xs font-medium text-[#e5e5e5]">{l.avatar}</span>
                </div>
                <div className="flex-1">
                  <div className="font-medium text-[#e5e5e5]">{l.n}</div>
                  <div className="text-xs text-[#6b6b7b]">{l.co} • {l.dur}</div>
                </div>
                <DashWave />
                <span className="rounded-full border border-[#00ff88]/30 bg-[#00ff88]/10 px-2.5 py-1 text-xs font-medium text-[#00ff88]">{l.lang}</span>
              </div>
            ))}
          </div>
          <button onClick={() => setVw("live")} className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#00ff88]/10 border border-[#00ff88]/30 px-4 py-3 font-medium text-[#00ff88] transition-all hover:bg-[#00ff88]/20">
            Open Live Monitoring
            <span className="text-lg">→</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div className="rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-5 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[#ff6b6b]" />
              <h3 className="font-semibold text-[#e5e5e5]">Top Objections</h3>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-[#2a2a3a] bg-[#1a1a24] px-2 py-1 text-xs text-[#6b6b7b]">
              This Week
              <ChevronDown className="h-3 w-3" />
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="text-[#e5e5e5]">Pricing</span>
                <span className="text-[#ff6b6b]">35%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#1a1a24]">
                <div className="h-full w-[35%] rounded-full bg-[#ff6b6b]" />
              </div>
            </div>
            <div>
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="text-[#e5e5e5]">Timing</span>
                <span className="text-[#ffaa00]">28%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#1a1a24]">
                <div className="h-full w-[28%] rounded-full bg-[#ffaa00]" />
              </div>
            </div>
            <div>
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="text-[#e5e5e5]">Features</span>
                <span className="text-[#00ff88]">18%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#1a1a24]">
                <div className="h-full w-[18%] rounded-full bg-[#00ff88]" />
              </div>
            </div>
          </div>
          <button className="mt-4 flex items-center gap-1 text-sm text-[#00ff88] hover:underline">
            View All Objections <span>→</span>
          </button>
        </div>

        <div className="rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-5 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-[#00ff88]" />
              <h3 className="font-semibold text-[#e5e5e5]">Pipeline Stages</h3>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-[#2a2a3a] bg-[#1a1a24] px-2 py-1 text-xs text-[#6b6b7b]">
              This Week
              <ChevronDown className="h-3 w-3" />
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00ff88]/10">
                <Mic className="h-4 w-4 text-[#00ff88]" />
              </div>
              <div className="flex-1">
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-[#e5e5e5]">Pitch</span>
                  <span className="text-[#e5e5e5]">85%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#1a1a24]">
                  <div className="h-full w-[85%] rounded-full bg-[#00ff88]" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00ff88]/10">
                <MessageSquare className="h-4 w-4 text-[#00ff88]" />
              </div>
              <div className="flex-1">
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-[#e5e5e5]">Objection Handling</span>
                  <span className="text-[#e5e5e5]">62%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#1a1a24]">
                  <div className="h-full w-[62%] rounded-full bg-[#00ff88]" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00ff88]/10">
                <Users className="h-4 w-4 text-[#00ff88]" />
              </div>
              <div className="flex-1">
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-[#e5e5e5]">Qualified</span>
                  <span className="text-[#e5e5e5]">41%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#1a1a24]">
                  <div className="h-full w-[41%] rounded-full bg-[#00ff88]" />
                </div>
              </div>
            </div>
          </div>
          <button className="mt-4 flex items-center gap-1 text-sm text-[#00ff88] hover:underline">
            View Pipeline Analytics <span>→</span>
          </button>
        </div>

        <div className="rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-5 backdrop-blur-xl">
          <h3 className="mb-4 font-semibold text-[#e5e5e5]">Brokers by State (India)</h3>
          <IndiaMap />
          <button className="mt-4 flex items-center gap-1 text-sm text-[#00ff88] hover:underline">
            View All States <span>→</span>
          </button>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-5 backdrop-blur-xl">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00ff88]/10">
            <MessageSquare className="h-4 w-4 text-[#00ff88]" />
          </div>
          <div>
            <h3 className="font-semibold text-[#e5e5e5]">Language Distribution</h3>
            <p className="text-xs text-[#6b6b7b]">Real-time multilingual interaction tracking</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 w-20">
                <div className="h-2 w-2 rounded-full bg-[#00ff88]" />
                <span className="text-sm text-[#e5e5e5]">Hinglish</span>
              </div>
              <div className="flex-1 h-2 overflow-hidden rounded-full bg-[#1a1a24]">
                <div className="h-full w-[42%] rounded-full bg-[#00ff88]" />
              </div>
              <span className="text-sm text-[#6b6b7b] w-12 text-right">42%</span>
              <span className="text-sm text-[#e5e5e5] w-10 text-right">524</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 w-20">
                <div className="h-2 w-2 rounded-full bg-[#00ff88]" />
                <span className="text-sm text-[#e5e5e5]">Hindi</span>
              </div>
              <div className="flex-1 h-2 overflow-hidden rounded-full bg-[#1a1a24]">
                <div className="h-full w-[28%] rounded-full bg-[#00ff88]" />
              </div>
              <span className="text-sm text-[#6b6b7b] w-12 text-right">28%</span>
              <span className="text-sm text-[#e5e5e5] w-10 text-right">348</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 w-20">
                <div className="h-2 w-2 rounded-full bg-[#3b82f6]" />
                <span className="text-sm text-[#e5e5e5]">English</span>
              </div>
              <div className="flex-1 h-2 overflow-hidden rounded-full bg-[#1a1a24]">
                <div className="h-full w-[16%] rounded-full bg-[#3b82f6]" />
              </div>
              <span className="text-sm text-[#6b6b7b] w-12 text-right">16%</span>
              <span className="text-sm text-[#e5e5e5] w-10 text-right">199</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 w-20">
                <div className="h-2 w-2 rounded-full bg-[#3b82f6]" />
                <span className="text-sm text-[#e5e5e5]">Tamil</span>
              </div>
              <div className="flex-1 h-2 overflow-hidden rounded-full bg-[#1a1a24]">
                <div className="h-full w-[6%] rounded-full bg-[#3b82f6]" />
              </div>
              <span className="text-sm text-[#6b6b7b] w-12 text-right">6%</span>
              <span className="text-sm text-[#e5e5e5] w-10 text-right">75</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 w-20">
                <div className="h-2 w-2 rounded-full bg-[#ff6b6b]" />
                <span className="text-sm text-[#e5e5e5]">Telugu</span>
              </div>
              <div className="flex-1 h-2 overflow-hidden rounded-full bg-[#1a1a24]">
                <div className="h-full w-[4%] rounded-full bg-[#ff6b6b]" />
              </div>
              <span className="text-sm text-[#6b6b7b] w-12 text-right">4%</span>
              <span className="text-sm text-[#e5e5e5] w-10 text-right">50</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 w-20">
                <div className="h-2 w-2 rounded-full bg-[#ffaa00]" />
                <span className="text-sm text-[#e5e5e5]">Kannada</span>
              </div>
              <div className="flex-1 h-2 overflow-hidden rounded-full bg-[#1a1a24]">
                <div className="h-full w-[2%] rounded-full bg-[#ffaa00]" />
              </div>
              <span className="text-sm text-[#6b6b7b] w-12 text-right">2%</span>
              <span className="text-sm text-[#e5e5e5] w-10 text-right">25</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 w-20">
                <div className="h-2 w-2 rounded-full bg-[#3b82f6]" />
                <span className="text-sm text-[#e5e5e5]">Marathi</span>
              </div>
              <div className="flex-1 h-2 overflow-hidden rounded-full bg-[#1a1a24]">
                <div className="h-full w-[2%] rounded-full bg-[#3b82f6]" />
              </div>
              <span className="text-sm text-[#6b6b7b] w-12 text-right">2%</span>
              <span className="text-sm text-[#e5e5e5] w-10 text-right">25</span>
            </div>
          </div>
          <div className="rounded-xl border border-[#2a2a3a]/50 bg-[#1a1a24]/50 p-4">
            <p className="text-xs text-[#6b6b7b] mb-1">Most Used Language</p>
            <p className="text-xl font-bold text-[#00ff88] mb-3">Hinglish</p>
            <div className="flex items-center gap-2 text-xs text-[#00ff88] mb-2">
              <TrendingUp className="h-3 w-3" />
              <span>18% interactions</span>
            </div>
            <p className="text-xs text-[#6b6b7b]">vs last 7 days</p>
            <div className="mt-3">
              <Spark />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function MiniWave({ active = true }: { active?: boolean }) {
  const [bars, setBars] = useState<{h: string, a: string}[]>([])
  useEffect(() => {
    setBars([...Array(8)].map(() => ({
      h: active ? `${4 + Math.random() * 12}px` : "4px",
      a: active ? `pulse ${0.3 + Math.random() * 0.4}s ease-in-out infinite` : "none"
    })))
  }, [active])

  const displayBars = bars.length ? bars : [...Array(8)].map(() => ({ h: active ? "10px" : "4px", a: active ? "pulse 0.5s ease-in-out infinite" : "none" }))

  return (
    <div className="flex h-4 items-center gap-0.5">
      {displayBars.map((b, i) => (
        <div key={i} className={`w-0.5 rounded-full ${active ? "bg-[#00ff88]" : "bg-[#3a3a4a]"}`} style={{ height: b.h, animation: b.a }} />
      ))}
    </div>
  )
}

function LiveWave() {
  const [bars, setBars] = useState<{h: string, o: number, a: string}[]>([])
  useEffect(() => {
    setBars([...Array(40)].map(() => ({
      h: `${2 + Math.random() * 20}px`,
      o: 0.3 + Math.random() * 0.7,
      a: `pulse ${0.2 + Math.random() * 0.3}s ease-in-out infinite`
    })))
  }, [])
  const displayBars = bars.length ? bars : [...Array(40)].map(() => ({ h: "12px", o: 0.6, a: "pulse 0.35s ease-in-out infinite" }))
  return (
    <div className="flex h-6 items-center justify-center gap-0.5">
      {displayBars.map((b, i) => (
        <div key={i} className="w-1 rounded-full bg-[#00ff88]" style={{ height: b.h, opacity: b.o, animation: b.a }} />
      ))}
    </div>
  )
}

function ConfidenceGauge({ v }: { v: number }) {
  const r = 50
  const c = 2 * Math.PI * r
  const o = c - (v / 100) * c
  return (
    <div className="relative flex items-center justify-center">
      <svg width="130" height="130" className="-rotate-90">
        <circle cx="65" cy="65" r={r} fill="none" stroke="#1a1a24" strokeWidth="10" />
        <circle cx="65" cy="65" r={r} fill="none" stroke="url(#cg)" strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={o} style={{ filter: "drop-shadow(0 0 6px #00ff88)" }} />
        <defs>
          <linearGradient id="cg" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00ff88" />
            <stop offset="100%" stopColor="#00cc6a" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-bold text-[#e5e5e5]">{v}</span>
        <span className="text-xs text-[#6b6b7b]">/100</span>
      </div>
    </div>
  )
}

function TrendChart() {
  const pts = [30, 45, 40, 55, 50, 65, 60]
  const w = 140, h = 50, px = w / (pts.length - 1)
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${i * px},${h - (p / 100) * h}`).join(" ")
  return (
    <svg width={w} height={h} className="overflow-visible">
      <defs>
        <linearGradient id="tg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00ff88" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#00ff88" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L${w},${h} L0,${h} Z`} fill="url(#tg)" />
      <path d={path} fill="none" stroke="#00ff88" strokeWidth="2" />
      {pts.map((p, i) => (
        <circle key={i} cx={i * px} cy={h - (p / 100) * h} r="3" fill="#00ff88" />
      ))}
      <g className="text-[8px] fill-[#6b6b7b]">
        <text x="0" y={h + 12}>8 May</text>
        <text x={w / 2 - 10} y={h + 12}>10 May</text>
        <text x={w - 20} y={h + 12}>14 May</text>
      </g>
      <g className="text-[8px] fill-[#6b6b7b]">
        <text x={w + 4} y="10">100</text>
        <text x={w + 4} y={h / 2 + 3}>50</text>
        <text x={w + 4} y={h}>0</text>
      </g>
    </svg>
  )
}

function SentimentChart() {
  const days = ["8 May", "9 May", "10 May", "11 May", "12 May", "13 May", "14 May"]
  const pos = [45, 50, 55, 48, 60, 55, 58]
  const neu = [30, 28, 25, 32, 25, 30, 28]
  const neg = [15, 12, 10, 18, 8, 12, 10]
  const w = 240, h = 80, px = w / (days.length - 1)
  const mkPath = (d: number[]) => d.map((p, i) => `${i === 0 ? "M" : "L"}${i * px},${h - (p / 100) * h}`).join(" ")
  return (
    <svg width={w} height={h + 30} className="overflow-visible">
      <path d={mkPath(pos)} fill="none" stroke="#00ff88" strokeWidth="2" />
      <path d={mkPath(neu)} fill="none" stroke="#3b82f6" strokeWidth="2" />
      <path d={mkPath(neg)} fill="none" stroke="#ef4444" strokeWidth="2" />
      {pos.map((_, i) => <circle key={`p${i}`} cx={i * px} cy={h - (pos[i] / 100) * h} r="3" fill="#00ff88" />)}
      {neu.map((_, i) => <circle key={`n${i}`} cx={i * px} cy={h - (neu[i] / 100) * h} r="3" fill="#3b82f6" />)}
      {neg.map((_, i) => <circle key={`g${i}`} cx={i * px} cy={h - (neg[i] / 100) * h} r="3" fill="#ef4444" />)}
      <g className="text-[9px] fill-[#6b6b7b]">
        {days.map((d, i) => <text key={d} x={i * px - 12} y={h + 15}>{d}</text>)}
      </g>
      <line x1="0" y1={h} x2={w} y2={h} stroke="#2a2a3a" strokeWidth="1" />
    </svg>
  )
}

function LiveView({ leads, setLeads }: { leads: Lead[], setLeads: React.Dispatch<React.SetStateAction<Lead[]>> }) {
  const [flt, setFlt] = useState<F>("all")
  const [aL, setAL] = useState<number | null>(leads.length > 0 ? leads[0].id : null)
  const [sec, setSec] = useState(83)
  
  
  const [showAddModal, setShowAddModal] = useState(false)
  const [newLead, setNewLead] = useState({
    n: "",
    lang: "English",
    t: "warm" as "hot" | "warm" | "cold",
    phone: ""
  })

  useEffect(() => {
    const t = setInterval(() => setSec((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [])

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`
  const fl = leads.filter((l) => flt === "all" || l.t === flt)
  const al = aL !== null ? leads.find((l) => l.id === aL) : null
  const counts = { all: leads.length, hot: leads.filter(l => l.t === "hot").length, warm: leads.filter(l => l.t === "warm").length, cold: leads.filter(l => l.t === "cold").length }

  const handleAddLead = () => {
    if (!newLead.n) return
    const id = Date.now()
    const l: Lead = {
      id,
      n: newLead.n,
      s: newLead.t === "hot" ? 85 : newLead.t === "warm" ? 60 : 35,
      t: newLead.t,
      lang: newLead.lang,
      co: "New Target",
      dur: "00:00",
      reason: "Newly added manual lead.",
      avatar: newLead.n.substring(0, 2).toUpperCase(),
      signals: ["Manual Entry", "Pending AI Analysis"],
      rec: "Initiate contact to gather signals.",
      msgs: [
        { r: "ai", t: `Hello ${newLead.n.split(" ")[0]}, this is Sarvam. How can I help you today?`, time: "00:00" },
      ]
    }
    setLeads([l, ...leads])
    setShowAddModal(false)
    setNewLead({ n: "", lang: "English", t: "warm", phone: "" })
  }

  const handleDelete = (e: React.MouseEvent, id: number) => {
    e.stopPropagation()
    setLeads(leads.filter(l => l.id !== id))
    if (aL === id) setAL(null)
  }

  return (
    <div className="relative grid h-[calc(100vh-10rem)] grid-cols-[300px_1fr_340px] gap-5">
      
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0f]/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-[400px] rounded-2xl border border-[#2a2a3a]/80 bg-[#12121a]/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl animate-in zoom-in-95 duration-200">
            <h3 className="mb-6 flex items-center gap-2 text-lg font-bold text-[#e5e5e5]">
              <UserPlus className="h-5 w-5 text-[#00ff88]" />
              Add New Lead
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#6b6b7b]">Full Name</label>
                <input 
                  value={newLead.n}
                  onChange={(e) => setNewLead({...newLead, n: e.target.value})}
                  type="text" 
                  placeholder="e.g. Rahul Sharma" 
                  className="w-full rounded-xl border border-[#2a2a3a] bg-[#1a1a24]/50 px-4 py-2.5 text-sm text-[#e5e5e5] placeholder-[#4a4a5a] outline-none transition-colors focus:border-[#00ff88]/50 focus:bg-[#1a1a24]"
                />
              </div>
              
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#6b6b7b]">Phone Number</label>
                <input 
                  value={newLead.phone}
                  onChange={(e) => setNewLead({...newLead, phone: e.target.value})}
                  type="tel" 
                  placeholder="+91 98765 43210" 
                  className="w-full rounded-xl border border-[#2a2a3a] bg-[#1a1a24]/50 px-4 py-2.5 text-sm text-[#e5e5e5] placeholder-[#4a4a5a] outline-none transition-colors focus:border-[#00ff88]/50 focus:bg-[#1a1a24]"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#6b6b7b]">Language</label>
                  <select 
                    value={newLead.lang}
                    onChange={(e) => setNewLead({...newLead, lang: e.target.value})}
                    className="w-full rounded-xl border border-[#2a2a3a] bg-[#1a1a24]/50 px-3 py-2.5 text-sm text-[#e5e5e5] outline-none transition-colors focus:border-[#00ff88]/50 focus:bg-[#1a1a24]"
                  >
                    <option value="English">English</option>
                    <option value="Hinglish">Hinglish</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Tamil">Tamil</option>
                    <option value="Telugu">Telugu</option>
                  </select>
                </div>
                
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#6b6b7b]">Temperature</label>
                  <select 
                    value={newLead.t}
                    onChange={(e) => setNewLead({...newLead, t: e.target.value as any})}
                    className="w-full rounded-xl border border-[#2a2a3a] bg-[#1a1a24]/50 px-3 py-2.5 text-sm text-[#e5e5e5] outline-none transition-colors focus:border-[#00ff88]/50 focus:bg-[#1a1a24]"
                  >
                    <option value="hot">Hot</option>
                    <option value="warm">Warm</option>
                    <option value="cold">Cold</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex items-center justify-end gap-3">
              <button 
                onClick={() => setShowAddModal(false)}
                className="rounded-xl border border-[#2a2a3a] bg-transparent px-5 py-2.5 text-sm font-medium text-[#6b6b7b] transition-colors hover:border-[#3a3a4a] hover:text-[#e5e5e5]"
              >
                Cancel
              </button>
              <button 
                onClick={handleAddLead}
                disabled={!newLead.n}
                className="rounded-xl bg-[#00ff88] px-5 py-2.5 text-sm font-semibold text-[#0a0a0f] shadow-[0_0_15px_rgba(0,255,136,0.3)] transition-all hover:bg-[#00cc6a] hover:shadow-[0_0_20px_rgba(0,255,136,0.5)] disabled:opacity-50 disabled:shadow-none"
              >
                Add Lead
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 backdrop-blur-xl">
        <div className="border-b border-[#2a2a3a]/50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b7b]">Lead Queue</h3>
              <div className="flex h-4 w-4 items-center justify-center rounded-full bg-[#2a2a3a]">
                <Info className="h-2.5 w-2.5 text-[#6b6b7b]" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowAddModal(true)} className="group flex h-7 items-center justify-center gap-1.5 rounded-lg border border-[#00ff88]/30 bg-[#00ff88]/10 px-2.5 text-xs font-medium text-[#00ff88] transition-all hover:bg-[#00ff88]/20 hover:shadow-[0_0_12px_rgba(0,255,136,0.2)]">
                <Plus className="h-3.5 w-3.5 transition-transform group-hover:scale-110" />
                Add Lead
              </button>
              <Filter className="h-4 w-4 text-[#6b6b7b] cursor-pointer hover:text-[#e5e5e5]" />
            </div>
          </div>
          <div className="flex gap-1.5">
            {(["all", "hot", "warm", "cold"] as F[]).map((f) => (
              <button key={f} onClick={() => setFlt(f)} className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${flt === f ? "border-[#00ff88]/50 bg-[#00ff88]/10 text-[#00ff88]" : "border-[#2a2a3a] bg-transparent text-[#6b6b7b] hover:border-[#3a3a4a]"}`}>
                {f === "hot" && <Flame className="h-3 w-3 text-[#ff6b6b]" />}
                {f === "warm" && <span className="text-[#ffaa00]">~</span>}
                {f === "cold" && <Snowflake className="h-3 w-3 text-[#6b9fff]" />}
                {f === "all" ? `All (${counts.all})` : f === "hot" ? `Hot (${counts.hot})` : f === "warm" ? `Warm (${counts.warm})` : `Cold (${counts.cold})`}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 space-y-2 overflow-y-auto p-3">
          {fl.map((l) => (
            <div role="button" tabIndex={0} key={l.id} onClick={() => setAL(l.id)} className={`w-full cursor-pointer rounded-xl border p-3 text-left transition-all ${aL === l.id ? "border-[#00ff88]/60 bg-[#00ff88]/5 shadow-[0_0_15px_rgba(0,255,136,0.1)]" : "border-[#2a2a3a]/50 bg-[#1a1a24]/30 hover:border-[#3a3a4a]"}`}>
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2a2a3a] to-[#1a1a24]">
                  <span className="text-xs font-semibold text-[#e5e5e5]">{l.avatar}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#e5e5e5]">{l.n}</span>
                    <div className="flex items-center gap-2">
                      <span className={`text-lg font-bold ${l.s >= 70 ? "text-[#00ff88]" : l.s >= 40 ? "text-[#ffaa00]" : "text-[#6b6b7b]"}`}>{l.s}%</span>
                      <button 
                        onClick={(e) => handleDelete(e, l.id)}
                        className="flex h-6 w-6 items-center justify-center rounded border border-transparent text-[#4a4a5a] transition-all hover:border-[#ff4444]/30 hover:bg-[#ff4444]/10 hover:text-[#ff4444] hover:shadow-[0_0_10px_rgba(255,68,68,0.2)]"
                        title="Delete Lead"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#6b6b7b]">
                    <span>{l.co}</span>
                    <span>•</span>
                    <span>{l.lang}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    {aL === l.id ? (
                      <div className="flex items-center gap-2">
                        <Phone className="h-3 w-3 text-[#00ff88]" />
                        <span className="text-xs text-[#00ff88]">Live Call</span>
                        <MiniWave active />
                      </div>
                    ) : (
                      <MiniWave active={false} />
                    )}
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${l.t === "hot" ? "bg-[#00ff88]/15 text-[#00ff88]" : l.t === "warm" ? "bg-[#ffaa00]/15 text-[#ffaa00]" : "bg-[#6b6b7b]/15 text-[#6b6b7b]"}`}>
                        {l.t.charAt(0).toUpperCase() + l.t.slice(1)}
                      </span>
                      <span className="text-xs text-[#6b6b7b]">{l.dur}</span>
                    </div>
                  </div>
                  
                  
                  {aL === l.id && (
                    <div className="mt-4 overflow-hidden rounded-xl border border-[#2a2a3a]/80 bg-[#12121a]/80 p-4 shadow-[0_4px_20px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all duration-500 animate-in fade-in slide-in-from-top-2">
                      <div className="mb-3 flex items-center justify-between border-b border-[#2a2a3a]/50 pb-2">
                        <div className="flex items-center gap-2">
                          <Bot className="h-4 w-4 text-[#00ff88]" />
                          <span className="text-xs font-bold uppercase tracking-wider text-[#e5e5e5]">AI Lead Insight</span>
                        </div>
                        <span className="rounded bg-[#2a2a3a]/50 px-2 py-0.5 text-[10px] font-medium text-[#6b6b7b]">
                          Confidence: <span className={l.t === "hot" ? "text-[#00ff88]" : l.t === "warm" ? "text-[#ffaa00]" : "text-[#6b9fff]"}>{l.s}%</span>
                        </span>
                      </div>
                      
                      <div className="mb-4">
                        <span className="mb-2 block text-[10px] uppercase tracking-wider text-[#6b6b7b]">Detected Signals</span>
                        <div className="grid gap-1.5">
                          {l.signals.map((sig, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-[#e5e5e5]">
                              <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${l.t === "hot" ? "text-[#00ff88]" : l.t === "warm" ? "text-[#ffaa00]" : "text-[#6b9fff]"}`} />
                              <span>{sig}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className={`rounded-lg border p-3 ${l.t === "hot" ? "border-[#00ff88]/30 bg-[#00ff88]/10" : l.t === "warm" ? "border-[#ffaa00]/30 bg-[#ffaa00]/10" : "border-[#6b9fff]/30 bg-[#6b9fff]/10"}`}>
                        <div className="mb-1 flex items-center gap-1.5">
                          <AlertCircle className={`h-3.5 w-3.5 ${l.t === "hot" ? "text-[#00ff88]" : l.t === "warm" ? "text-[#ffaa00]" : "text-[#6b9fff]"}`} />
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${l.t === "hot" ? "text-[#00ff88]" : l.t === "warm" ? "text-[#ffaa00]" : "text-[#6b9fff]"}`}>AI Recommendation</span>
                        </div>
                        <p className="text-xs italic leading-relaxed text-[#e5e5e5]">&ldquo;{l.rec}&rdquo;</p>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-[#2a2a3a]/50 p-3">
          <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#2a2a3a] py-2.5 text-sm text-[#6b6b7b] transition-all hover:border-[#3a3a4a] hover:text-[#e5e5e5]">
            View All Leads
            <span className="text-lg">→</span>
          </button>
        </div>
      </div>


      <div className="flex flex-col rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 backdrop-blur-xl">
        <div className="border-b border-[#2a2a3a]/50 px-5 py-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold text-[#e5e5e5]">LIVE VOICE STREAM</h3>
              <div className="flex items-center gap-1.5 rounded-full bg-[#ff4444]/10 px-2 py-0.5">
                <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff4444]" />
                <span className="text-xs font-medium text-[#ff4444]">REC</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Volume2 className="h-4 w-4 text-[#6b6b7b]" />
                <span className="text-xs text-[#6b6b7b]">HD</span>
              </div>
              <span className="font-mono text-2xl font-bold text-[#00ff88]" style={{ textShadow: "0 0 10px rgba(0,255,136,0.5)" }}>{fmt(sec)}</span>
            </div>
          </div>
          <div className="text-xs text-[#6b6b7b]">Call ID: 41334-4619-300789</div>
          <div className="mt-3 flex items-center gap-4 rounded-lg border border-[#2a2a3a]/50 bg-[#1a1a24]/50 p-3">
            <div className="text-xs font-medium uppercase text-[#00ff88]">Active Agent</div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[#e5e5e5]">VartaSync (Hinglish)</span>
              <div className="flex gap-1">
                <span className="text-sm">🇮🇳</span>
                <span className="text-sm">🇬🇧</span>
              </div>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <MiniWave active />
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00ff88]/10">
                <Bot className="h-5 w-5 text-[#00ff88]" />
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {(al?.msgs || []).map((m, i) => (
            <div key={i} className={`flex items-start gap-3 ${m.r === "ai" ? "" : "flex-row-reverse"}`}>
              <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full ${m.r === "ai" ? "bg-[#00ff88]/10" : "bg-[#2a2a3a]"}`}>
                {m.r === "ai" ? <Bot className="h-4 w-4 text-[#00ff88]" /> : <span className="text-xs font-medium text-[#e5e5e5]">{al?.avatar}</span>}
              </div>
              <div className={`max-w-[75%] ${m.r === "ai" ? "" : "text-right"}`}>
                <div className="mb-1 flex items-center gap-2 text-xs text-[#6b6b7b]">
                  <span className={m.r === "ai" ? "text-[#00ff88]" : "text-[#e5e5e5]"}>{m.r === "ai" ? "Sarvam" : `Lead — ${al?.n || "Unknown"}`}</span>
                  <span>{m.time}</span>
                </div>
                <div className={`rounded-2xl px-4 py-3 ${m.r === "ai" ? "rounded-tl-sm bg-gradient-to-br from-[#1e3a2f] to-[#0d2818] border border-[#00ff88]/20" : "rounded-tr-sm bg-[#2a2a3a]"}`}>
                  <p className="text-sm leading-relaxed text-[#e5e5e5]">{m.t}</p>
                </div>
                {m.r === "ai" && <div className="mt-1.5 flex items-center gap-1"><MiniWave active={false} /></div>}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-[#2a2a3a]/50 p-4">
          <div className="mb-3 flex items-center gap-4">
            <div className="flex items-center gap-2 text-[#00ff88]">
              <div className="h-2 w-2 animate-pulse rounded-full bg-[#00ff88]" />
              <span className="text-sm">Listening...</span>
            </div>
            <div className="flex-1">
              <LiveWave />
            </div>
            <button className="flex h-12 w-12 items-center justify-center rounded-full bg-[#00ff88] shadow-[0_0_20px_rgba(0,255,136,0.4)]">
              <Mic className="h-6 w-6 text-[#0a0a0f]" />
            </button>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-[#2a2a3a] bg-[#1a1a24]/50 px-4 py-3">
            <input type="text" placeholder="Add notes or comments..." className="flex-1 bg-transparent text-sm text-[#e5e5e5] placeholder-[#6b6b7b] outline-none" />
            <div className="flex items-center gap-2">
              <Paperclip className="h-4 w-4 cursor-pointer text-[#6b6b7b] hover:text-[#e5e5e5]" />
              <Smile className="h-4 w-4 cursor-pointer text-[#6b6b7b] hover:text-[#e5e5e5]" />
              <Plus className="h-4 w-4 cursor-pointer text-[#6b6b7b] hover:text-[#e5e5e5]" />
            </div>
            <button className="rounded-lg bg-[#00ff88]/10 px-3 py-1.5 text-sm font-medium text-[#00ff88] hover:bg-[#00ff88]/20">Add Note</button>
          </div>
        </div>
      </div>


      <div className="flex flex-col gap-4 overflow-y-auto">
        <div className="rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-4 backdrop-blur-xl">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b7b]">Confidence Score</h3>
            <div className="flex items-center gap-1 text-xs text-[#00ff88]">
              <TrendingUp className="h-3 w-3" />
              <span>12% vs last 7 days</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ConfidenceGauge v={al?.s || 87} />
            <TrendChart />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2">
            <div className="rounded-lg bg-[#1a1a24]/50 p-2 text-center">
              <div className="text-[10px] text-[#6b6b7b]">Sentiment</div>
              <div className="text-xs font-semibold text-[#00ff88]">Positive</div>
            </div>
            <div className="rounded-lg bg-[#1a1a24]/50 p-2 text-center">
              <div className="text-[10px] text-[#6b6b7b]">Objections</div>
              <div className="text-xs font-semibold text-[#ff6b6b]">1</div>
            </div>
            <div className="rounded-lg bg-[#1a1a24]/50 p-2 text-center">
              <div className="text-[10px] text-[#6b6b7b]">Duration</div>
              <div className="text-xs font-semibold text-[#e5e5e5]">02:46</div>
            </div>
            <div className="rounded-lg bg-[#1a1a24]/50 p-2 text-center">
              <div className="text-[10px] text-[#6b6b7b]">Talk Ratio</div>
              <div className="text-xs font-semibold text-[#e5e5e5]">62%</div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-4 backdrop-blur-xl">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b7b]">Objection Matrix Checklist</h3>
            <span className="text-xs text-[#6b6b7b]">5/6 Completed</span>
          </div>
          <div className="flex gap-4">
            <div className="flex-1 space-y-2">
              {objs.map((o, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`flex h-5 w-5 items-center justify-center rounded ${o.st === "resolved" ? "bg-[#00ff88]" : "border border-[#3a3a4a] bg-[#1a1a24]"}`}>
                    {o.st === "resolved" && <Check className="h-3 w-3 text-[#0a0a0f]" />}
                  </div>
                  <span className={`text-sm ${o.st === "resolved" ? "text-[#e5e5e5]" : "text-[#6b6b7b]"}`}>{o.n}</span>
                </div>
              ))}
            </div>
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#00ff88]/10">
              <CheckCircle2 className="h-12 w-12 text-[#00ff88]" />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-4 backdrop-blur-xl">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b7b]">Sentiment Trend</h3>
              <Info className="h-3 w-3 text-[#6b6b7b]" />
            </div>
            <div className="flex items-center gap-2">
              <select className="rounded border border-[#2a2a3a] bg-[#1a1a24] px-2 py-1 text-xs text-[#6b6b7b]">
                <option>Language</option>
              </select>
              <select className="rounded border border-[#2a2a3a] bg-[#1a1a24] px-2 py-1 text-xs text-[#6b6b7b]">
                <option>7 Days</option>
              </select>
            </div>
          </div>
          <div className="mb-2 flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1"><div className="h-2 w-2 rounded-full bg-[#00ff88]" /><span className="text-[#6b6b7b]">Positive</span></div>
            <div className="flex items-center gap-1"><div className="h-2 w-2 rounded-full bg-[#3b82f6]" /><span className="text-[#6b6b7b]">Neutral</span></div>
            <div className="flex items-center gap-1"><div className="h-2 w-2 rounded-full bg-[#ef4444]" /><span className="text-[#6b6b7b]">Negative</span></div>
          </div>
          <SentimentChart />
        </div>

        <div className="rounded-xl border border-[#2a2a3a]/60 bg-gradient-to-br from-[#12121a]/95 to-[#0d0d14]/95 p-4 backdrop-blur-xl">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#6b6b7b]">Quick Actions</h3>
          <div className="mb-3 grid grid-cols-2 gap-2">
            <button className="flex items-center justify-center gap-2 rounded-lg bg-[#00ff88] px-4 py-3 font-semibold text-[#0a0a0f] transition-all hover:shadow-[0_0_20px_rgba(0,255,136,0.4)]">
              <Phone className="h-4 w-4" />
              Take Over Call
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg border border-[#2a2a3a] bg-[#1a1a24] px-4 py-3 font-medium text-[#e5e5e5] transition-all hover:border-[#3a3a4a]">
              <PhoneOff className="h-4 w-4" />
              Mute Call
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            <button className="flex flex-col items-center gap-1 rounded-lg border border-[#2a2a3a] bg-[#1a1a24]/50 p-2 text-center transition-all hover:border-[#3a3a4a]">
              <MessageCircle className="h-4 w-4 text-[#6b6b7b]" />
              <span className="text-[10px] text-[#6b6b7b]">WhatsApp</span>
              <span className="text-[10px] text-[#6b6b7b]">Fallback</span>
            </button>
            <button className="flex flex-col items-center gap-1 rounded-lg border border-[#2a2a3a] bg-[#1a1a24]/50 p-2 text-center transition-all hover:border-[#3a3a4a]">
              <Clock className="h-4 w-4 text-[#6b6b7b]" />
              <span className="text-[10px] text-[#6b6b7b]">Schedule</span>
              <span className="text-[10px] text-[#6b6b7b]">Callback</span>
            </button>
            <button className="flex flex-col items-center gap-1 rounded-lg border border-[#2a2a3a] bg-[#1a1a24]/50 p-2 text-center transition-all hover:border-[#3a3a4a]">
              <UserPlus className="h-4 w-4 text-[#6b6b7b]" />
              <span className="text-[10px] text-[#6b6b7b]">Add to</span>
              <span className="text-[10px] text-[#6b6b7b]">CRM</span>
            </button>
            <button className="flex flex-col items-center gap-1 rounded-lg border border-[#2a2a3a] bg-[#1a1a24]/50 p-2 text-center transition-all hover:border-[#3a3a4a]">
              <MoreHorizontal className="h-4 w-4 text-[#6b6b7b]" />
              <span className="text-[10px] text-[#6b6b7b]">More</span>
              <span className="text-[10px] text-[#6b6b7b]">Actions</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function VartaSyncDashboard({ onLogout }: DashboardProps) {
  const [vw, setVw] = useState<V>("dash")
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifTab, setNotifTab] = useState("all")
  const [leads, setLeads] = useState<Lead[]>(initialLeads)
  const notifRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const notifs = [
    { id: 1, type: "call", title: "New Call Received", desc: "Arjun Mehta from TechCorp has started a call.", time: "10:32 AM", unread: true, section: "Today", icon: <Phone className="h-4 w-4 text-[#00ff88]" />, bg: "bg-[#00ff88]/10" },
    { id: 2, type: "intent", title: "High Intent Detected", desc: "Vikram Singh shows high buying intent for your product.", time: "10:28 AM", unread: true, section: "Today", icon: <Flame className="h-4 w-4 text-[#ff6b6b]" />, bg: "bg-[#ff6b6b]/10" },
    { id: 3, type: "success", title: "Call Completed", desc: "Priya Sharma's call has been completed successfully.", time: "10:15 AM", unread: true, section: "Today", icon: <CheckCircle2 className="h-4 w-4 text-[#00ff88]" />, bg: "bg-[#00ff88]/10" },
    { id: 4, type: "agent", title: "Agent Performance Alert", desc: "Arjun Mehta's performance is above 90% today.", time: "09:45 AM", unread: false, section: "Earlier", icon: <User className="h-4 w-4 text-[#00ff88]" />, bg: "bg-[#00ff88]/10" },
    { id: 5, type: "system", title: "Daily Summary Ready", desc: "Your daily analytics summary is ready to view.", time: "09:30 AM", unread: false, section: "Earlier", icon: <BarChart3 className="h-4 w-4 text-[#00ff88]" />, bg: "bg-[#00ff88]/10" },
  ]

  return (
    <div className="flex min-h-screen bg-[#0a0a0f]">
      <aside className="fixed left-0 top-0 flex h-screen w-52 flex-col border-r border-[#2a2a3a]/50 bg-gradient-to-b from-[#0d0d14] to-[#0a0a0f]">
        <div className="flex items-center gap-2 border-b border-[#2a2a3a]/50 px-4 py-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00ff88]" style={{ boxShadow: "0 0 15px rgba(0,255,136,0.4)" }}>
            <Users className="h-4 w-4 text-[#0a0a0f]" />
          </div>
          <span className="text-lg font-bold text-[#e5e5e5]">VartaSync</span>
        </div>
        <nav className="flex-1 p-3">
          <ul className="space-y-1">
            <li>
              <button onClick={() => setVw("dash")} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-all ${vw === "dash" ? "bg-[#00ff88]/10 text-[#00ff88]" : "text-[#6b6b7b] hover:bg-[#1a1a24] hover:text-[#e5e5e5]"}`} style={vw === "dash" ? { textShadow: "0 0 10px rgba(0,255,136,0.5)" } : {}}>
                <LayoutDashboard className="h-4 w-4" />
                <span className="font-medium">Dashboard</span>
              </button>
            </li>
            <li>
              <button onClick={() => setVw("live")} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-all ${vw === "live" ? "bg-[#00ff88]/10 text-[#00ff88]" : "text-[#6b6b7b] hover:bg-[#1a1a24] hover:text-[#e5e5e5]"}`} style={vw === "live" ? { textShadow: "0 0 10px rgba(0,255,136,0.5)" } : {}}>
                <Radio className="h-4 w-4" />
                <span className="font-medium">Live Monitoring</span>
                {vw !== "live" && <div className="ml-auto h-1.5 w-1.5 animate-pulse rounded-full bg-[#00ff88]" />}
              </button>
            </li>
          </ul>
        </nav>

        <div className="space-y-3 p-3">
          <div className="rounded-lg border border-[#2a2a3a]/50 bg-[#1a1a24]/50 p-3">
            <div className="mb-2 flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-[#00ff88]" />
              <span className="text-xs text-[#6b6b7b]">System Status</span>
            </div>
            <span className="text-sm font-semibold text-[#00ff88]">All Systems Operational</span>
          </div>

          {onLogout && (
            <button onClick={onLogout} className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#2a2a3a] bg-[#1a1a24]/50 px-3 py-2.5 text-sm text-[#6b6b7b] transition-all hover:border-[#ff6b6b]/30 hover:bg-[#ff6b6b]/10 hover:text-[#ff6b6b]">
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          )}
        </div>
      </aside>

      <main className="ml-52 flex-1 p-6">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#e5e5e5]">{vw === "dash" ? "Dashboard" : "Live Monitoring"}</h1>
            <p className="mt-1 text-sm text-[#6b6b7b]">Real-time voice agent monitoring and analytics</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-lg border border-[#2a2a3a] bg-[#1a1a24] px-3 py-2">
              <Calendar className="h-4 w-4 text-[#6b6b7b]" />
              <span className="text-sm text-[#e5e5e5]">May 14, 2024</span>
              <ChevronDown className="h-4 w-4 text-[#6b6b7b]" />
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-[#2a2a3a] bg-[#1a1a24] px-3 py-2">
              <Filter className="h-4 w-4 text-[#6b6b7b]" />
              <span className="text-sm text-[#e5e5e5]">All Agents</span>
              <ChevronDown className="h-4 w-4 text-[#6b6b7b]" />
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[#00ff88]/30 bg-[#00ff88]/10 px-3 py-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-[#00ff88]" />
              <span className="text-sm font-medium text-[#00ff88]">Live</span>
            </div>
            <div className="relative" ref={notifRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`flex h-10 w-10 items-center justify-center rounded-full border ${showNotifications ? 'border-[#00ff88]/50 bg-[#00ff88]/10 text-[#00ff88]' : 'border-[#2a2a3a] bg-[#1a1a24] text-[#6b6b7b]'} cursor-pointer hover:border-[#3a3a4a] transition-all`}
              >
                <Bell className="h-4 w-4" />
              </button>
              <div className="absolute -right-1 -top-1 flex h-5 w-5 pointer-events-none items-center justify-center rounded-full bg-[#ff6b6b] text-[10px] font-bold text-white">3</div>
              
              {showNotifications && (
                <div className="absolute right-0 top-full mt-3 w-[360px] rounded-xl border border-[#2a2a3a]/80 bg-[#12121a]/95 backdrop-blur-xl p-0 shadow-[0_10px_40px_rgba(0,0,0,0.5)] z-50 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="flex items-center justify-between border-b border-[#2a2a3a]/50 p-4">
                    <h3 className="font-semibold text-[#e5e5e5]">Notifications</h3>
                    <div className="flex items-center gap-4">
                      <button className="text-xs text-[#00ff88] hover:underline">Mark all as read</button>
                      <button onClick={() => setShowNotifications(false)} className="text-[#6b6b7b] hover:text-[#e5e5e5] transition-colors">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex gap-5 border-b border-[#2a2a3a]/50 px-4 pt-2">
                    {['All', 'Calls', 'System', 'Agents'].map(tab => (
                      <button 
                        key={tab}
                        onClick={() => setNotifTab(tab.toLowerCase())}
                        className={`border-b-2 px-1 pb-2 text-sm font-medium transition-colors ${notifTab === tab.toLowerCase() ? 'border-[#00ff88] text-[#00ff88]' : 'border-transparent text-[#6b6b7b] hover:text-[#e5e5e5]'}`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div className="max-h-[380px] overflow-y-auto p-4 space-y-5">
                    <div>
                      <div className="mb-2.5 text-xs font-semibold text-[#6b6b7b]">Today</div>
                      <div className="space-y-2">
                        {notifs.filter(n => n.section === 'Today').map(n => (
                          <div key={n.id} className="group flex gap-3 rounded-lg border border-[#2a2a3a]/50 bg-[#1a1a24]/40 p-3 transition-colors hover:border-[#3a3a4a] hover:bg-[#1a1a24]/80 cursor-pointer">
                            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${n.bg}`}>
                              {n.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-medium text-[#e5e5e5] truncate">{n.title}</h4>
                              <p className="mt-0.5 text-xs text-[#6b6b7b] line-clamp-2">{n.desc}</p>
                              <span className="mt-1 block text-[10px] text-[#4a4a5a]">{n.time}</span>
                            </div>
                            {n.unread && (
                              <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#00ff88] shadow-[0_0_8px_rgba(0,255,136,0.5)]" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <div className="mb-2.5 text-xs font-semibold text-[#6b6b7b]">Earlier</div>
                      <div className="space-y-2">
                        {notifs.filter(n => n.section === 'Earlier').map(n => (
                          <div key={n.id} className="group flex gap-3 rounded-lg border border-[#2a2a3a]/50 bg-[#1a1a24]/40 p-3 transition-colors hover:border-[#3a3a4a] hover:bg-[#1a1a24]/80 cursor-pointer">
                            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${n.bg}`}>
                              {n.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-medium text-[#e5e5e5] truncate">{n.title}</h4>
                              <p className="mt-0.5 text-xs text-[#6b6b7b] line-clamp-2">{n.desc}</p>
                              <span className="mt-1 block text-[10px] text-[#4a4a5a]">{n.time}</span>
                            </div>
                            {n.unread && (
                              <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#00ff88] shadow-[0_0_8px_rgba(0,255,136,0.5)]" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#2a2a3a]/50 p-3 text-center">
                    <button className="text-sm font-medium text-[#00ff88] hover:underline transition-all">
                      View All Notifications →
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="relative">
              <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2a2a3a] to-[#1a1a24]">
                  <span className="text-xs font-semibold text-[#e5e5e5]">RS</span>
                </div>
                <div>
                  <div className="text-sm font-medium text-[#e5e5e5]">Rahul Sharma</div>
                  <div className="text-xs text-[#6b6b7b]">Sales Manager</div>
                </div>
                <ChevronDown className={`h-4 w-4 text-[#6b6b7b] transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
              </button>
              {showProfileMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 rounded-lg border border-[#2a2a3a] bg-[#1a1a24] py-1 shadow-xl z-50">
                  {onLogout && (
                    <button onClick={() => { setShowProfileMenu(false); onLogout(); }} className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-[#e5e5e5] hover:bg-[#2a2a3a] transition-colors">
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>
        {vw === "dash" ? <DashView setVw={setVw} leads={leads} /> : <LiveView leads={leads} setLeads={setLeads} />}
      </main>
    </div>
  )
}
