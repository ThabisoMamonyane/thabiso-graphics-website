import React, { useState } from 'react';
import { 
  Bell, 
  Megaphone, 
  Calendar, 
  User, 
  GraduationCap, 
  Menu, 
  ChevronRight, 
  RefreshCw, 
  Home, 
  Check, 
  ArrowRight,
  Sparkles,
  BookOpen,
  Info,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Custom SVG Shield Logo for Ziggy Preschool
const ZiggyCrest = ({ className = "h-8 w-8" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Shield Base */}
    <path 
      d="M50 5 L15 17 V50 C15 72 30 88 50 95 C70 88 85 72 85 50 V17 L50 5 Z" 
      fill="#FCD34D" 
      stroke="#1E1B4B" 
      strokeWidth="6"
    />
    {/* Inner Shield */}
    <path 
      d="M50 12 L22 22 V48 C22 66 34 81 50 87 C66 81 78 66 78 48 V22 L50 12 Z" 
      fill="#F59E0B" 
    />
    {/* Center Star */}
    <polygon 
      points="50,28 55,39 67,41 58,49 60,61 50,55 40,61 42,49 33,41 45,39" 
      fill="#1E1B4B" 
    />
    {/* Bottom Scroll Ribbon */}
    <path 
      d="M10 80 Q50 90 90 80 L85 70 Q50 80 15 70 Z" 
      fill="#1E1B4B" 
    />
    {/* Star inside the ribbon or tiny text simulated */}
    <circle cx="50" cy="77" r="3" fill="#FCD34D" />
  </svg>
);

// Custom SVG Logo for School1 High School
const School1Logo = ({ className = "h-8 w-8" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M50 10 L10 30 L50 50 L90 30 Z" 
      fill="#047857" 
      stroke="#064E3B" 
      strokeWidth="5"
    />
    <path 
      d="M25 45 V65 C25 75 36 85 50 85 C64 85 75 75 75 65 V45" 
      fill="none" 
      stroke="#047857" 
      strokeWidth="8" 
      strokeLinecap="round"
    />
    <path 
      d="M50 50 V85" 
      stroke="#064E3B" 
      strokeWidth="4"
    />
    {/* Small inner shield with 1 */}
    <circle cx="50" cy="50" r="14" fill="#064E3B" />
    <text x="50" y="55" fill="#FFFFFF" fontSize="16" fontWeight="bold" textAnchor="middle">1</text>
  </svg>
);

export default function SchoolMessengerMockup() {
  const [activeSchool, setActiveSchool] = useState<'preschool' | 'highschool'>('preschool');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'announcements' | 'profile' | 'schools' | 'menu'>('dashboard');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [joinedGroups, setJoinedGroups] = useState<string[]>([]);

  // Simulation of loading data on refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 800);
  };

  const toggleGroup = (groupName: string) => {
    if (joinedGroups.includes(groupName)) {
      setJoinedGroups(joinedGroups.filter(g => g !== groupName));
    } else {
      setJoinedGroups([...joinedGroups, groupName]);
    }
  };

  // Content depending on selected school
  const schoolData = {
    preschool: {
      name: 'Ziggy Preschool',
      parentName: 'Parent1',
      role: 'parent @ Ziggy Preschool',
      logo: <ZiggyCrest className="h-9 w-9" />,
      tagline: 'Welcome to your digital dashboard. Access your courses, events, and announcements in one place.',
      announcementsCount: 4,
      calendarCount: 0,
      recentActivity: 'Risk Management Guidelines PDF updated by Principal Ndlovu.',
      availableGroups: ['Grade RR Parents Pool', 'Preschool Baking Commitee', 'Storytime Volunteers']
    },
    highschool: {
      name: 'School1 High School',
      parentName: 'Parent1',
      role: 'parent @ School1 High School',
      logo: <School1Logo className="h-9 w-9" />,
      tagline: 'Access class timetables, athletic calendars, and high school academic resources instantly.',
      announcementsCount: 7,
      calendarCount: 3,
      recentActivity: 'Under-16 Rugby fixtures released. Practice starts Wednesday 15:00.',
      availableGroups: ['Grade 10 Parents Alliance', 'School Choir Committee', 'Athletics Fan Group']
    }
  };

  const currentData = schoolData[activeSchool];

  return (
    <div className="relative w-full max-w-[340px] h-[580px] bg-[#EEF4FA] rounded-[36px] border-[8px] border-slate-900 shadow-2xl overflow-hidden font-sans text-slate-800 flex flex-col mx-auto transition-transform duration-500 hover:scale-[1.02] focus-within:ring-2 focus-within:ring-brand-accent">
      
      {/* Device Camera Notch */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-4 bg-slate-900 rounded-b-xl z-50 flex items-center justify-center">
        <div className="w-12 h-1 bg-slate-800 rounded-full mb-1"></div>
      </div>

      {/* Screen Container */}
      <div className="flex-1 flex flex-col pt-6 pb-12 overflow-y-auto no-scrollbar relative bg-[#F4F8FC]">
        
        {/* TOP STATUS BAR AREA (Within screen) */}
        <div className="px-5 py-1 flex justify-between items-center text-[10px] font-semibold text-slate-500 tracking-wider">
          <span>09:41</span>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-slate-400 rounded-full inline-block"></span>
            <span>LTE</span>
          </div>
        </div>

        {/* HEADER */}
        <div className="px-5 pt-2 pb-3 flex justify-between items-center bg-white border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 animate-bounce-slow">
              {currentData.logo}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="font-bold text-slate-950 text-sm">Hello, {currentData.parentName}</h4>
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium">{currentData.role}</p>
            </div>
          </div>
          
          {/* Notification Trigger with Badge */}
          <button 
            onClick={() => {
              setShowNotifications(!showNotifications);
              setHasUnread(false);
            }}
            className="relative p-2.5 bg-slate-50 rounded-full hover:bg-slate-100 transition-colors"
            aria-label="Toggle notifications"
          >
            <Bell className="h-4.5 w-4.5 text-slate-700" />
            {hasUnread && (
              <span className="absolute top-1 right-1.5 w-2 h-2 bg-[#C2482F] rounded-full animate-pulse"></span>
            )}
          </button>
        </div>

        {/* NOTIFICATIONS DROPDOWN */}
        <AnimatePresence>
          {showNotifications && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-[72px] left-4 right-4 bg-white rounded-xl shadow-lg border border-slate-100 p-3.5 z-40 text-xs"
            >
              <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-slate-100">
                <span className="font-bold text-slate-900">Notifications</span>
                <button 
                  onClick={() => setShowNotifications(false)} 
                  className="text-slate-400 hover:text-slate-600 text-[10px] font-bold uppercase"
                >
                  Close
                </button>
              </div>
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                <div className="p-2 bg-orange-50 border-l-2 border-brand-accent rounded">
                  <p className="font-semibold text-slate-900 text-[11px]">📢 Pajama Day Tomorrow!</p>
                  <p className="text-[10px] text-slate-600 mt-0.5">Bring slippers and a soft teddy bear. No school uniform needed!</p>
                </div>
                <div className="p-2 bg-blue-50 border-l-2 border-blue-500 rounded">
                  <p className="font-semibold text-slate-900 text-[11px]">📅 PTA AGM Meeting</p>
                  <p className="text-[10px] text-slate-600 mt-0.5">Annual general meeting in the main hall at 18:00 this Thursday.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SCREEN CONTENT AREA BASED ON TAB */}
        <div className="flex-1 p-4 space-y-4">
          
          {/* TAB 1: DASHBOARD VIEW */}
          {activeTab === 'dashboard' && (
            <>
              {/* SCHOOL ACCORDION SELECTOR */}
              <div className="grid grid-cols-2 gap-2 bg-white p-1 rounded-xl shadow-sm border border-slate-100">
                <button
                  onClick={() => setActiveSchool('highschool')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-1 text-[11px] font-bold rounded-lg transition-all ${
                    activeSchool === 'highschool'
                      ? 'bg-[#3577F1] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <School1Logo className="h-4.5 w-4.5" />
                  <span className="truncate">School1 High</span>
                </button>

                <button
                  onClick={() => setActiveSchool('preschool')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-1 text-[11px] font-bold rounded-lg transition-all ${
                    activeSchool === 'preschool'
                      ? 'bg-[#3577F1] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <ZiggyCrest className="h-4.5 w-4.5" />
                  <span className="truncate">Ziggy Preschool</span>
                </button>
              </div>

              {/* ANNOUNCEMENT BANNER CARD */}
              <div className="relative bg-gradient-to-r from-[#4E8DF7] to-[#1F5FCE] rounded-2xl p-5 text-white shadow-md overflow-hidden group">
                {/* Floating decorative star shape */}
                <div className="absolute right-[-10px] bottom-[-10px] opacity-15 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                  <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.21l8.2-1.192z"/>
                  </svg>
                </div>

                <div className="relative z-10 space-y-3">
                  <h3 className="font-bold text-lg leading-tight tracking-tight drop-shadow-sm">
                    {currentData.name}
                  </h3>
                  <p className="text-white/85 text-[11px] leading-relaxed max-w-[210px]">
                    {currentData.tagline}
                  </p>
                  <button 
                    onClick={() => setActiveTab('profile')}
                    className="flex items-center gap-1 bg-white text-[#1F5FCE] px-4 py-2 rounded-xl text-[11px] font-bold shadow-sm hover:bg-slate-50 active:scale-95 transition-all"
                  >
                    View Profile
                    <ChevronRight className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {/* STATS SECTION */}
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <h5 className="font-bold text-slate-900 text-[12px] tracking-tight">Dashboard Stats</h5>
                  <button 
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                    className="flex items-center gap-1 text-[10px] font-bold text-[#3577F1] hover:text-[#1F5FCE] disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3 w-3 ${isRefreshing ? 'animate-spin' : ''}`} />
                    Refresh
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Stats Card 1: Announcements */}
                  <button 
                    onClick={() => setActiveTab('announcements')}
                    className="bg-white p-4 rounded-xl text-center border border-slate-100 shadow-sm hover:border-indigo-100 hover:shadow-md transition-all group"
                  >
                    <div className="mx-auto w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                      <Megaphone className="h-5 w-5 text-indigo-500" />
                    </div>
                    <span className="block text-2xl font-black text-indigo-950">
                      {isRefreshing ? '...' : currentData.announcementsCount}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 tracking-wide uppercase">Announcements</span>
                  </button>

                  {/* Stats Card 2: Calendar */}
                  <div className="bg-white p-4 rounded-xl text-center border border-slate-100 shadow-sm hover:border-blue-100 hover:shadow-md transition-all group">
                    <div className="mx-auto w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                      <Calendar className="h-5 w-5 text-blue-500" />
                    </div>
                    <span className="block text-2xl font-black text-slate-950">
                      {isRefreshing ? '...' : currentData.calendarCount}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 tracking-wide uppercase">Calendar</span>
                  </div>
                </div>
              </div>

              {/* MY GROUPS */}
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <h5 className="font-bold text-slate-900 text-[12px] tracking-tight">My Groups</h5>
                  <button 
                    onClick={() => setActiveTab('menu')}
                    className="text-[10px] font-bold text-[#3577F1] hover:underline"
                  >
                    See All
                  </button>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm text-center">
                  {joinedGroups.length === 0 ? (
                    <p className="text-[11px] text-slate-400 italic">No groups joined yet</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5 justify-center">
                      {joinedGroups.map((g) => (
                        <span key={g} className="bg-[#3577F1]/10 text-[#1F5FCE] text-[10px] font-bold px-2.5 py-1 rounded-full border border-[#3577F1]/20">
                          {g}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  {/* Interactive Option to Join a Group */}
                  <div className="mt-3 pt-2.5 border-t border-slate-50 flex flex-col gap-1.5 text-left">
                    <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Suggested Groups</p>
                    <div className="space-y-1">
                      {currentData.availableGroups.map((group) => {
                        const isJoined = joinedGroups.includes(group);
                        return (
                          <button
                            key={group}
                            onClick={() => toggleGroup(group)}
                            className="w-full flex justify-between items-center p-1.5 rounded text-[10px] text-left hover:bg-slate-50 transition-colors"
                          >
                            <span className={isJoined ? 'text-slate-950 font-bold' : 'text-slate-600'}>
                              {group}
                            </span>
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                              isJoined ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-600'
                            }`}>
                              {isJoined ? 'Leave' : 'Join'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* RECENT ACTIVITY */}
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <h5 className="font-bold text-slate-900 text-[12px] tracking-tight">Recent Activity</h5>
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Today</span>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex items-start gap-3">
                  <div className="p-1.5 bg-[#C2482F]/10 text-[#C2482F] rounded-lg mt-0.5">
                    <Info className="h-4 w-4" />
                  </div>
                  <div>
                    <h6 className="font-bold text-[11px] text-slate-900">Latest Document Issued</h6>
                    <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                      {currentData.recentActivity}
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: ANNOUNCEMENTS VIEW */}
          {activeTab === 'announcements' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <h5 className="font-bold text-slate-950 text-sm">School Announcements</h5>
                <span className="text-[10px] bg-[#3577F1]/10 text-[#3577F1] px-2 py-0.5 font-bold rounded">
                  {activeSchool === 'preschool' ? 'Preschool' : 'High School'}
                </span>
              </div>

              {activeSchool === 'preschool' ? (
                <div className="space-y-2.5">
                  <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-1.5">
                      <span className="text-[10px] font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded uppercase">Urgent</span>
                      <span className="text-[9px] text-slate-400">July 5, 2026</span>
                    </div>
                    <h6 className="font-bold text-[11px] text-slate-950">📢 PYJAMA DAY TOMORROW!</h6>
                    <p className="text-[10px] text-slate-600 mt-1 leading-relaxed">
                      Leon/Leah can wear comfortable pajamas. Please remember slippers, a favorite storybook, and a clean teddy bear for storytelling circle.
                    </p>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-1.5">
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded uppercase">General</span>
                      <span className="text-[9px] text-slate-400">July 2, 2026</span>
                    </div>
                    <h6 className="font-bold text-[11px] text-slate-950">🧁 Mid-Year Cake Sale Charity</h6>
                    <p className="text-[10px] text-slate-600 mt-1 leading-relaxed">
                      All proceeds will fund the expansion of our sensory play sandbox. Voluntary baked goods donations welcome at reception from 07:00.
                    </p>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-1.5">
                      <span className="text-[10px] font-bold text-[#C2482F] bg-red-50 px-2 py-0.5 rounded uppercase">Notice</span>
                      <span className="text-[9px] text-slate-400">June 28, 2026</span>
                    </div>
                    <h6 className="font-bold text-[11px] text-slate-950">🚧 Parking Lot Driveway Maintenance</h6>
                    <p className="text-[10px] text-slate-600 mt-1 leading-relaxed">
                      South wing driveway will be closed for repaving. Please use the north circular drop-off lane. Traffic marshals will be present.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-1.5">
                      <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded uppercase">Sports</span>
                      <span className="text-[9px] text-slate-400">July 5, 2026</span>
                    </div>
                    <h6 className="font-bold text-[11px] text-slate-950">🏉 Rugby Season Fixtures Out</h6>
                    <p className="text-[10px] text-slate-600 mt-1 leading-relaxed">
                      Our Under-16 and First XV teams are playing away at St. Andrews this Saturday. Bus departs school grounds exactly at 07:30.
                    </p>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-1.5">
                      <span className="text-[10px] font-bold text-[#C2482F] bg-red-50 px-2 py-0.5 rounded uppercase">Academic</span>
                      <span className="text-[9px] text-slate-400">July 1, 2026</span>
                    </div>
                    <h6 className="font-bold text-[11px] text-slate-950">📝 Term 3 Exam Timetable Draft</h6>
                    <p className="text-[10px] text-slate-600 mt-1 leading-relaxed">
                      The official exam schedule for Grades 10 to 12 is uploaded. Please review for any clashes and report to Mrs. Adams by Friday.
                    </p>
                  </div>
                </div>
              )}

              <button 
                onClick={() => setActiveTab('dashboard')}
                className="w-full py-2 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-lg hover:bg-slate-200 transition-colors text-center block"
              >
                Back to Dashboard
              </button>
            </div>
          )}

          {/* TAB 3: PROFILE VIEW */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="pb-2 border-b border-slate-100">
                <h5 className="font-bold text-slate-950 text-sm">Parent Profile</h5>
              </div>

              <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 text-center">
                <div className="w-14 h-14 bg-[#3577F1]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <User className="h-7 w-7 text-[#3577F1]" />
                </div>
                <h6 className="font-bold text-slate-900 text-sm">Muzi Mthembu (Parent1)</h6>
                <p className="text-[10px] text-slate-400 mt-0.5">ID: SM-8319-ZA</p>

                <div className="mt-4 space-y-2 text-left text-xs border-t border-slate-100 pt-3">
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-400 text-[10px]">Email</span>
                    <span className="text-slate-800 font-semibold text-[10px]">parent1@ziggypreschool.co.za</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-400 text-[10px]">Contact</span>
                    <span className="text-slate-800 font-semibold text-[10px]">+27 82 123 4567</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-400 text-[10px]">Learners Connected</span>
                    <span className="text-slate-800 font-semibold text-[10px]">Leo (Grade R), Sihle (Grade 10)</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-3 flex items-center gap-3">
                <div className="p-2 bg-green-50 rounded-lg text-green-600">
                  <Lock className="h-4 w-4" />
                </div>
                <div>
                  <h6 className="font-bold text-[10px] text-slate-900">Security Certificate Verified</h6>
                  <p className="text-[9px] text-slate-400 mt-0.5">POPIA & GDPR compliant system</p>
                </div>
              </div>

              <button 
                onClick={() => setActiveTab('dashboard')}
                className="w-full py-2 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-lg hover:bg-slate-200 text-center block"
              >
                Back to Dashboard
              </button>
            </div>
          )}

          {/* TAB 4: SCHOOLS VIEW */}
          {activeTab === 'schools' && (
            <div className="space-y-3">
              <div className="pb-2 border-b border-slate-100">
                <h5 className="font-bold text-slate-950 text-sm">Affiliated Schools</h5>
              </div>

              <div className="space-y-2">
                <div className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                  activeSchool === 'preschool' ? 'border-[#3577F1] bg-white shadow-sm' : 'border-slate-100 bg-slate-50'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <ZiggyCrest className="h-8 w-8" />
                    <div>
                      <h6 className="font-bold text-[11px] text-slate-950">Ziggy Preschool</h6>
                      <p className="text-[9px] text-slate-400 mt-0.5">1 Learner Registered • Active</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      setActiveSchool('preschool');
                      setActiveTab('dashboard');
                    }}
                    className="text-[10px] font-bold text-[#3577F1] hover:underline"
                  >
                    Select
                  </button>
                </div>

                <div className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                  activeSchool === 'highschool' ? 'border-[#3577F1] bg-white shadow-sm' : 'border-slate-100 bg-slate-50'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <School1Logo className="h-8 w-8" />
                    <div>
                      <h6 className="font-bold text-[11px] text-slate-950">School1 High School</h6>
                      <p className="text-[9px] text-slate-400 mt-0.5">1 Learner Registered</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      setActiveSchool('highschool');
                      setActiveTab('dashboard');
                    }}
                    className="text-[10px] font-bold text-[#3577F1] hover:underline"
                  >
                    Select
                  </button>
                </div>
              </div>

              <div className="border border-dashed border-slate-200 p-3 rounded-xl text-center bg-white">
                <p className="text-[10px] text-slate-500 font-bold">+ Register Another School</p>
                <p className="text-[8px] text-slate-400 mt-0.5">Requires secure invitation token from administrator.</p>
              </div>

              <button 
                onClick={() => setActiveTab('dashboard')}
                className="w-full py-2 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-lg hover:bg-slate-200 text-center block"
              >
                Back to Dashboard
              </button>
            </div>
          )}

          {/* TAB 5: MENU VIEW */}
          {activeTab === 'menu' && (
            <div className="space-y-4">
              <div className="pb-2 border-b border-slate-100">
                <h5 className="font-bold text-slate-950 text-sm">Application Menu</h5>
              </div>

              <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden text-xs">
                <div className="p-2.5 border-b border-slate-50 hover:bg-slate-50 flex justify-between items-center cursor-pointer">
                  <span className="text-slate-700">App Language</span>
                  <span className="text-slate-400 text-[10px] font-bold uppercase">English (ZA)</span>
                </div>
                <div className="p-2.5 border-b border-slate-50 hover:bg-slate-50 flex justify-between items-center cursor-pointer">
                  <span className="text-slate-700">Push Notifications</span>
                  <span className="text-green-500 text-[10px] font-bold">ENABLED</span>
                </div>
                <div className="p-2.5 border-b border-slate-50 hover:bg-slate-50 flex justify-between items-center cursor-pointer">
                  <span className="text-slate-700">Help Center / Support</span>
                  <ChevronRight className="h-3 w-3 text-slate-400" />
                </div>
                <div className="p-2.5 hover:bg-slate-50 flex justify-between items-center cursor-pointer text-red-500">
                  <span className="font-bold">Logout Session</span>
                </div>
              </div>

              <div className="bg-[#1F5FCE]/5 rounded-xl border border-[#3577F1]/10 p-3 text-center">
                <p className="text-[9px] text-[#1F5FCE] font-bold uppercase tracking-widest">School Messenger v2.4.1</p>
                <p className="text-[8px] text-slate-400 mt-0.5">Designed by Thabiso Graphics • Johannesburg</p>
              </div>

              <button 
                onClick={() => setActiveTab('dashboard')}
                className="w-full py-2 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-lg hover:bg-slate-200 text-center block"
              >
                Back to Dashboard
              </button>
            </div>
          )}

        </div>

        {/* STICKY BOTTOM NAVIGATION BAR */}
        <div className="absolute bottom-0 left-0 right-0 h-13 bg-white border-t border-slate-100 flex items-center justify-around px-2 z-30">
          
          {/* Dashboard Icon Button */}
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center justify-center w-12 h-10 rounded-lg transition-all ${
              activeTab === 'dashboard' ? 'text-[#3577F1]' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Home className="h-4.5 w-4.5" />
            <span className="text-[8px] font-bold mt-0.5">Dashboard</span>
          </button>

          {/* Announcements Icon Button */}
          <button 
            onClick={() => setActiveTab('announcements')}
            className={`flex flex-col items-center justify-center w-12 h-10 rounded-lg transition-all ${
              activeTab === 'announcements' ? 'text-[#3577F1]' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Megaphone className="h-4.5 w-4.5" />
            <span className="text-[8px] font-bold mt-0.5">News</span>
          </button>

          {/* Profile Icon Button */}
          <button 
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center w-12 h-10 rounded-lg transition-all ${
              activeTab === 'profile' ? 'text-[#3577F1]' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <User className="h-4.5 w-4.5" />
            <span className="text-[8px] font-bold mt-0.5">Profile</span>
          </button>

          {/* Schools Icon Button */}
          <button 
            onClick={() => setActiveTab('schools')}
            className={`flex flex-col items-center justify-center w-12 h-10 rounded-lg transition-all ${
              activeTab === 'schools' ? 'text-[#3577F1]' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <GraduationCap className="h-4.5 w-4.5" />
            <span className="text-[8px] font-bold mt-0.5">Schools</span>
          </button>

          {/* Menu Icon Button */}
          <button 
            onClick={() => setActiveTab('menu')}
            className={`flex flex-col items-center justify-center w-12 h-10 rounded-lg transition-all ${
              activeTab === 'menu' ? 'text-[#3577F1]' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Menu className="h-4.5 w-4.5" />
            <span className="text-[8px] font-bold mt-0.5">Menu</span>
          </button>

        </div>

      </div>
      
      {/* Device Bottom Indicator Bar */}
      <div className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-28 h-1 bg-slate-900 rounded-full z-50"></div>
    </div>
  );
}
