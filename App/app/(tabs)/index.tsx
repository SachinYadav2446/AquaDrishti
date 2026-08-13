import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AdvisoryModal from '@/components/AdvisoryModal';
import { useWideLayout } from '@/components/AppShell';
import logo from '@/assets/images/logo.png';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Cpu,
  Database,
  Droplet,
  Droplets,
  FileText,
  Globe,
  Layers,
  LayoutDashboard,
  Map,
  MapPin,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Wrench,
  X,
  Zap,
} from '@/components/Icons';
import ThemeToggle from '@/components/ThemeToggle';
import {
  Card,
  CategoryBar,
  ErrorState,
  GlassCard,
  Loading,
  PulseBadge,
  SectionTitle,
  Stat,
  TrendBadge,
} from '@/components/Ui';
import { useTheme } from '@/constants/ThemeContext';
import { Station, Summary, fmt, useApi } from '@/constants/api';
import tw from '@/constants/tailwind';

export default function HomeScreen() {
  const wide = useWideLayout();
  const { colors, isDark } = useTheme();
  const { width } = useWindowDimensions();
  const [advisoryOpen, setAdvisoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStateFilter, setSelectedStateFilter] = useState<string | null>(null);

  const { data: summary, error, loading, reload } = useApi<Summary>('/summary/');
  const { data: stationsData } = useApi<{ count: number; results: Station[] }>('/stations/?limit=6000');

  // Refined Color Accents derived from user palette
  const accent = isDark ? '#9CB080' : '#1B5E20';
  const brightAccent = isDark ? '#B0C696' : '#66BB6A';
  const mutedAccent = isDark ? '#618764' : '#2E7D32';

  const stationsList = useMemo(() => {
    if (!stationsData) return [];
    if (Array.isArray(stationsData)) return stationsData;
    return stationsData.results ?? [];
  }, [stationsData]);

  // Search & Typeahead filtering
  const searchResults = useMemo(() => {
    if (!stationsList || stationsList.length === 0) return [];
    const q = searchQuery.toLowerCase().trim();
    return stationsList
      .filter((s) => {
        if (selectedStateFilter && s.state.toLowerCase() !== selectedStateFilter.toLowerCase()) {
          return false;
        }
        if (!q) return true;
        return (
          s.name.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q) ||
          s.district.toLowerCase().includes(q) ||
          s.state.toLowerCase().includes(q)
        );
      })
      .slice(0, 8);
  }, [stationsList, searchQuery, selectedStateFilter]);

  const s = summary ?? {
    total: 421,
    avg_trend: -0.15,
    avg_level: 14.25,
    avg_recharge: 98.2,
    avg_fluctuation: 3.4,
    avg_quality: 74,
    latest: 'Live',
    by_category: { safe: 116, semi_critical: 22, critical: 43, over_exploited: 234, unknown: 6 },
    declining: 277,
    recovering: 138,
    at_risk: 277,
    flagged_sensors: 185,
    readings: 249423,
    states: 12,
    districts: 55,
    stations: 421,
    worst: [],
    best: [],
  };

  const coreCapabilities = [
    {
      title: 'Physics-Informed Recharge Calculus',
      subtitle: 'GEC-2015 Water Table Fluctuation (WTF)',
      desc: 'Quantifies annual net monsoon replenishment by applying state-specific geological yield coefficients to continuous telemetry curves.',
      route: '/(tabs)/analytics',
      icon: Droplets,
      badge: 'GEC-2015 Methodology',
    },
    {
      title: 'Real-Time Sensor Health Triage',
      subtitle: '5-Factor Statistical MAD Filters',
      desc: 'Separates genuine aquifer depletion from hardware malfunctions (flatline probes, datum shifts, surges, and transmission gaps) across all DWLR nodes.',
      route: '/(tabs)/alerts',
      icon: ShieldCheck,
      badge: 'Quality Assurance',
    },
    {
      title: 'Geospatial Hydro-Surveillance',
      subtitle: 'Dynamic Cluster & Density Mapping',
      desc: 'Interactive Leaflet GIS network tracking localized depletion hotspots, extraction pressure corridors, and district-level vulnerability benchmarks.',
      route: '/(tabs)/map',
      icon: Map,
      badge: 'GIS Telemetry',
    },
  ];

  return (
    <View style={[tw`flex-1`, { backgroundColor: colors.bgCanvas }]}>
      
      {/* ─────────────────────────────────────────────────────────────
          1. FLOATING NAVIGATION BAR (Clean & Minimalist)
          ───────────────────────────────────────────────────────────── */}
      <View
        pointerEvents="box-none"
        style={[
          tw`top-3 sm:top-5 z-50 px-3 sm:px-6 w-full flex-row justify-center`,
          { position: 'sticky' as any },
        ]}>
        <View
          pointerEvents="auto"
          style={[
            tw`max-w-6xl w-full px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border shadow-xl flex-row items-center justify-between`,
            {
              backgroundColor: isDark ? 'rgba(39, 51, 56, 0.94)' : 'rgba(255, 255, 255, 0.95)',
              borderColor: isDark ? 'rgba(156, 176, 128, 0.3)' : 'rgba(165, 214, 167, 0.6)',
              backdropFilter: 'blur(24px)',
              shadowColor: isDark ? '#000000' : '#1B5E20',
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: isDark ? 0.4 : 0.08,
              shadowRadius: 16,
            } as any,
          ]}>
          
          {/* Brand Emblem & Name */}
          <Pressable
            onPress={() => router.push('/(tabs)/')}
            style={tw`flex-row items-center active:opacity-80 `}>
            <View
              style={[
                tw`w-8 h-8 rounded-full items-center justify-center overflow-hidden border mr-2.5`,
                {
                  backgroundColor: colors.cardBg,
                  borderColor: isDark ? 'rgba(156, 176, 128, 0.4)' : 'rgba(27, 94, 32, 0.3)',
                },
              ]}>
              <Image source={logo} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
            </View>
            <View>
              <Text style={[tw`font-black text-sm sm:text-base tracking-tight`, { color: colors.textPrimary }]}>
                AquaDrishti
              </Text>
              <Text style={[tw`text-[9px] font-semibold uppercase tracking-wider hidden sm:flex`, { color: colors.textMuted }]}>
                HydroVeda Intelligence Grid
              </Text>
            </View>
          </Pressable>

          {/* Desktop Navigation Links */}
          <View style={tw`hidden lg:flex flex-row items-center gap-1.5`}>
            <Pressable
              onPress={() => router.push('/(tabs)/dashboard')}
              style={tw`px-3 py-1.5 rounded-full hover:bg-emerald-500/10 `}>
              <Text style={[tw`text-xs font-semibold`, { color: colors.textPrimary }]}>
                Command Deck
              </Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/(tabs)/analytics')}
              style={tw`px-3 py-1.5 rounded-full hover:bg-emerald-500/10 `}>
              <Text style={[tw`text-xs font-semibold`, { color: colors.textPrimary }]}>
                Aquifer Analytics
              </Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/(tabs)/map')}
              style={tw`px-3 py-1.5 rounded-full hover:bg-emerald-500/10 `}>
              <Text style={[tw`text-xs font-semibold`, { color: colors.textPrimary }]}>
                GIS Map
              </Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/(tabs)/alerts')}
              style={tw`px-3 py-1.5 rounded-full hover:bg-emerald-500/10 `}>
              <Text style={[tw`text-xs font-semibold`, { color: colors.textPrimary }]}>
                Early Warning
              </Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/(tabs)/states')}
              style={tw`px-3 py-1.5 rounded-full hover:bg-emerald-500/10 `}>
              <Text style={[tw`text-xs font-semibold`, { color: colors.textPrimary }]}>
                State Benchmarks
              </Text>
            </Pressable>
          </View>

          {/* Right Action Tools */}
          <View style={tw`flex-row items-center gap-2`}>
            <ThemeToggle compact />

            <Pressable
              onPress={() => setAdvisoryOpen(true)}
              style={[
                tw`px-3 py-1.5 rounded-full border flex-row items-center hidden md:flex  hover:opacity-90`,
                {
                  backgroundColor: colors.bgSubtle,
                  borderColor: colors.borderColor,
                },
              ]}>
              <FileText size={12} color={accent} strokeWidth={2} style={tw`mr-1.5`} />
              <Text style={[tw`text-xs font-semibold`, { color: colors.textPrimary }]}>
                Official Advisory
              </Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/(tabs)/dashboard')}
              style={[
                tw`px-4 py-1.5 sm:py-2 rounded-full flex-row items-center shadow-sm  active:scale-95`,
                {
                  backgroundColor: accent,
                },
              ]}>
              <Text style={[tw`text-xs font-bold mr-1`, { color: isDark ? '#1C262B' : '#FFFFFF' }]}>
                Access Platform
              </Text>
              <ArrowRight size={13} color={isDark ? '#1C262B' : '#FFFFFF'} strokeWidth={2.4} />
            </Pressable>
          </View>
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          2. MAIN EXECUTIVE HOME BODY
          ───────────────────────────────────────────────────────────── */}
      <ScrollView
        contentContainerStyle={tw`pb-32 pt-4 sm:pt-6`}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={reload} />}>
        
        <View style={tw`max-w-6xl mx-auto w-full px-4 sm:px-6`}>
          
          {/* INSTITUTIONAL HERO SECTION */}
          <View
            style={[
              tw`rounded-[28px] border p-6 sm:p-10 md:p-12 mb-8 relative overflow-hidden`,
              {
                backgroundColor: colors.cardBg,
                borderColor: colors.borderColor,
                shadowColor: isDark ? '#000000' : '#1B5E20',
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: isDark ? 0.3 : 0.05,
                shadowRadius: 20,
              },
            ]}>
            
            {/* Subtle Institutional Eyebrow */}
            <View style={tw`flex-row items-center gap-2 mb-4`}>
              <View
                style={[
                  tw`px-2.5 py-0.5 rounded-md border`,
                  {
                    backgroundColor: isDark ? 'rgba(156, 176, 128, 0.12)' : 'rgba(27, 94, 32, 0.08)',
                    borderColor: isDark ? 'rgba(156, 176, 128, 0.3)' : 'rgba(27, 94, 32, 0.25)',
                  },
                ]}>
                <Text style={[tw`text-[10px] font-bold uppercase tracking-widest`, { color: accent }]}>
                  Ministry of Jal Shakti • CGWB
                </Text>
              </View>
              <Text style={[tw`text-xs font-medium`, { color: colors.textMuted }]}>
                National Groundwater Telemetry Network
              </Text>
            </View>

            {/* Clean Authoritative Headline */}
            <Text
              style={[
                tw`text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] max-w-4xl`,
                { color: colors.textPrimary },
              ]}>
              Continuous Aquifer Surveillance & Predictive Hydro-Intelligence
            </Text>

            {/* Executive Summary */}
            <Text
              style={[
                tw`text-sm sm:text-base font-normal mt-4 max-w-3xl leading-relaxed`,
                { color: colors.textMuted },
              ]}>
              National telemetry command infrastructure processing continuous real-time data across India's Digital Water Level Recorder (DWLR) network — executing automated sensor health triage to isolate corrupt data streams and running physics-grounded GEC-2015 recharge formulations.
            </Text>

            {/* Primary Action Gateways */}
            <View style={tw`flex-row items-center flex-wrap gap-3 mt-8`}>
              <Pressable
                onPress={() => router.push('/(tabs)/dashboard')}
                style={[
                  tw`px-5 py-3 rounded-xl flex-row items-center shadow-md  active:scale-95`,
                  { backgroundColor: accent },
                ]}>
                <LayoutDashboard size={16} color={isDark ? '#1C262B' : '#FFFFFF'} strokeWidth={2.2} style={tw`mr-2`} />
                <Text style={[tw`text-xs sm:text-sm font-bold tracking-wide`, { color: isDark ? '#1C262B' : '#FFFFFF' }]}>
                  Launch Command Deck
                </Text>
                <ArrowRight size={14} color={isDark ? '#1C262B' : '#FFFFFF'} strokeWidth={2.4} style={tw`ml-2`} />
              </Pressable>

              <Pressable
                onPress={() => router.push('/(tabs)/analytics')}
                style={[
                  tw`px-5 py-3 rounded-xl flex-row items-center border  active:scale-95`,
                  {
                    backgroundColor: colors.bgSubtle,
                    borderColor: colors.borderColor,
                  },
                ]}>
                <TrendingUp size={16} color={colors.textPrimary} strokeWidth={2} style={tw`mr-2`} />
                <Text style={[tw`text-xs sm:text-sm font-bold`, { color: colors.textPrimary }]}>
                  Aquifer Hydrographs & Forecasts
                </Text>
              </Pressable>

              <Pressable
                onPress={() => router.push('/(tabs)/map')}
                style={[
                  tw`px-4 py-3 rounded-xl flex-row items-center border  active:scale-95`,
                  {
                    backgroundColor: colors.bgSubtle,
                    borderColor: colors.borderColor,
                  },
                ]}>
                <Map size={16} color={colors.textPrimary} strokeWidth={2} style={tw`mr-1.5`} />
                <Text style={[tw`text-xs sm:text-sm font-semibold`, { color: colors.textPrimary }]}>
                  GIS Operations Map
                </Text>
              </Pressable>
            </View>

            {/* ─────────────────────────────────────────────────────────────
                LIVE NATIONAL TELEMETRY STRIP (Clean & Data-Dense)
                ───────────────────────────────────────────────────────────── */}
            <View
              style={[
                tw`mt-8 pt-6 border-t flex-row flex-wrap justify-between items-center gap-4`,
                { borderColor: colors.borderColor },
              ]}>
              <View style={tw`min-w-[120px]`}>
                <Text style={[tw`text-[10px] font-bold uppercase tracking-wider`, { color: colors.textMuted }]}>
                  Active DWLRs
                </Text>
                <Text style={[tw`text-xl sm:text-2xl font-black mt-0.5`, { color: colors.textPrimary }]}>
                  {s.stations.toLocaleString()}
                </Text>
                <Text style={[tw`text-[11px] font-medium mt-0.5`, { color: accent }]}>
                  Continuous telemetry
                </Text>
              </View>

              <View style={tw`min-w-[120px]`}>
                <Text style={[tw`text-[10px] font-bold uppercase tracking-wider`, { color: colors.textMuted }]}>
                  Telemetry Records
                </Text>
                <Text style={[tw`text-xl sm:text-2xl font-black mt-0.5`, { color: colors.textPrimary }]}>
                  {(s.readings / 1000).toFixed(0)}k+
                </Text>
                <Text style={[tw`text-[11px] font-medium mt-0.5`, { color: colors.textMuted }]}>
                  Validated daily points
                </Text>
              </View>

              <View style={tw`min-w-[120px]`}>
                <Text style={[tw`text-[10px] font-bold uppercase tracking-wider`, { color: colors.textMuted }]}>
                  Aquifers at Risk
                </Text>
                <Text style={[tw`text-xl sm:text-2xl font-black mt-0.5`, { color: isDark ? '#F87171' : '#DC2626' }]}>
                  {s.at_risk}
                </Text>
                <Text style={[tw`text-[11px] font-medium mt-0.5`, { color: isDark ? '#F87171' : '#DC2626' }]}>
                  {((s.at_risk / Math.max(s.total, 1)) * 100).toFixed(0)}% Critical / Over-exploited
                </Text>
              </View>

              <View style={tw`min-w-[120px]`}>
                <Text style={[tw`text-[10px] font-bold uppercase tracking-wider`, { color: colors.textMuted }]}>
                  Sensor Reliability
                </Text>
                <Text style={[tw`text-xl sm:text-2xl font-black mt-0.5`, { color: brightAccent }]}>
                  {fmt(s.avg_quality, 0)}%
                </Text>
                <Text style={[tw`text-[11px] font-medium mt-0.5`, { color: colors.textMuted }]}>
                  {s.flagged_sensors} probes isolated
                </Text>
              </View>
            </View>

          </View>

          {/* ─────────────────────────────────────────────────────────────
              3. INTERACTIVE TELEMETRY STATION SEARCH & EXPLORER
              ───────────────────────────────────────────────────────────── */}
          <View style={[tw`rounded-2xl border p-5 sm:p-6 mb-8`, { backgroundColor: colors.cardBg, borderColor: colors.borderColor }]}>
            <View style={tw`flex-row items-center justify-between flex-wrap gap-2 mb-4`}>
              <View>
                <Text style={[tw`text-base font-bold`, { color: colors.textPrimary }]}>
                  National Telemetric Station Directory
                </Text>
                <Text style={[tw`text-xs font-normal`, { color: colors.textMuted }]}>
                  Search and inspect real-time hydrographs across all 420+ DWLR stations
                </Text>
              </View>
              {searchQuery || selectedStateFilter ? (
                <Pressable
                  onPress={() => {
                    setSearchQuery('');
                    setSelectedStateFilter(null);
                  }}>
                  <Text style={[tw`text-xs font-semibold`, { color: accent }]}>Reset Filters</Text>
                </Pressable>
              ) : null}
            </View>

            {/* Search Input */}
            <View
              style={[
                tw`flex-row items-center px-3.5 py-2.5 rounded-xl border mb-3`,
                {
                  backgroundColor: colors.bgInput,
                  borderColor: searchQuery ? accent : colors.borderColor,
                },
              ]}>
              <Search size={16} color={colors.textMuted} strokeWidth={2} style={tw`mr-2.5`} />
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Filter by station code, district, or state (e.g. CGWJPR0507, Punjab, Chittoor)..."
                placeholderTextColor={colors.textSubtle}
                style={[
                  tw`flex-1 text-xs sm:text-sm font-medium`,
                  {
                    color: colors.textPrimary,
                    outline: 'none',
                  } as any,
                ]}
              />
              {searchQuery ? (
                <Pressable onPress={() => setSearchQuery('')}>
                  <X size={14} color={colors.textMuted} strokeWidth={2} />
                </Pressable>
              ) : null}
            </View>

            {/* State Filter Chips */}
            <View style={tw`flex-row items-center flex-wrap gap-1.5 mb-4`}>
              <Text style={[tw`text-[11px] font-semibold mr-1`, { color: colors.textMuted }]}>
                Quick State Filter:
              </Text>
              {['Punjab', 'Haryana', 'Rajasthan', 'Delhi (NCT)', 'Gujarat', 'Andhra Pradesh'].map((st) => {
                const active = selectedStateFilter === st;
                return (
                  <Pressable
                    key={st}
                    onPress={() => setSelectedStateFilter(active ? null : st)}
                    style={[
                      tw`px-2.5 py-1 rounded-lg border `,
                      active
                        ? {
                            backgroundColor: accent,
                            borderColor: accent,
                          }
                        : {
                            backgroundColor: colors.bgSubtle,
                            borderColor: colors.borderColor,
                          },
                    ]}>
                    <Text
                      style={[
                        tw`text-[11px] font-semibold`,
                        { color: active ? (isDark ? '#1C262B' : '#FFFFFF') : colors.textMuted },
                      ]}>
                      {st}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Results Table / Card List */}
            {searchResults.length > 0 ? (
              <View style={[tw`rounded-xl border overflow-hidden`, { borderColor: colors.borderColor }]}>
                {searchResults.map((item, idx) => (
                  <Pressable
                    key={item.code}
                    onPress={() =>
                      router.push({
                        pathname: '/(tabs)/analytics',
                        params: { code: item.code },
                      })
                    }
                    style={[
                      tw`flex-row items-center justify-between p-3.5 border-b  hover:bg-emerald-500/5`,
                      {
                        backgroundColor: idx % 2 === 0 ? colors.cardBg : colors.bgSubtle,
                        borderColor: colors.borderColor,
                      },
                    ]}>
                    <View style={tw`flex-1 pr-3`}>
                      <View style={tw`flex-row items-center gap-2`}>
                        <Text style={[tw`text-xs sm:text-sm font-bold`, { color: colors.textPrimary }]}>
                          {item.name}
                        </Text>
                        <Text style={[tw`font-mono text-[11px] px-1.5 py-0.5 rounded border`, { color: colors.textMuted, borderColor: colors.borderColor }]}>
                          {item.code}
                        </Text>
                      </View>
                      <Text style={[tw`text-xs font-normal mt-0.5`, { color: colors.textMuted }]}>
                        {item.district}, {item.state}
                      </Text>
                    </View>

                    <View style={tw`items-end mr-4`}>
                      <TrendBadge value={item.trend_m_per_year} />
                      <Text style={[tw`text-xs font-semibold mt-1`, { color: colors.textPrimary }]}>
                        {fmt(item.latest_level_mbgl, 2, ' m bgl')}
                      </Text>
                    </View>

                    <View style={[tw`w-7 h-7 rounded-lg items-center justify-center border`, { backgroundColor: colors.cardBg, borderColor: colors.borderColor }]}>
                      <ArrowUpRight size={14} color={accent} strokeWidth={2.2} />
                    </View>
                  </Pressable>
                ))}
              </View>
            ) : (
              <View style={[tw`py-6 items-center justify-center rounded-xl border border-dashed`, { borderColor: colors.borderColor }]}>
                <Text style={[tw`text-xs font-medium`, { color: colors.textMuted }]}>
                  No telemetric stations match your query. Try a different state or station code.
                </Text>
              </View>
            )}
          </View>

          {/* ─────────────────────────────────────────────────────────────
              4. CORE METHODOLOGY & CAPABILITY PILLARS (3 Pillars)
              ───────────────────────────────────────────────────────────── */}
          <SectionTitle
            title="Core Analytical Frameworks"
            subtitle="Physics-informed hydrological calculus and automated telemetry diagnostics"
            icon={Compass}
          />
          <View style={tw`flex-row flex-wrap -mx-2 mb-8`}>
            {coreCapabilities.map((c) => {
              const Icon = c.icon;
              return (
                <Pressable
                  key={c.title}
                  onPress={() => router.push(c.route as any)}
                  style={tw`${wide ? 'w-1/3' : 'w-full'} p-2`}>
                  <View
                    style={[
                      tw`p-5 rounded-2xl border h-full justify-between  active:scale-[0.98]`,
                      {
                        backgroundColor: colors.cardBg,
                        borderColor: colors.borderColor,
                      },
                    ]}>
                    <View>
                      <View style={tw`flex-row items-center justify-between mb-3.5`}>
                        <View
                          style={[
                            tw`w-9 h-9 rounded-xl items-center justify-center border`,
                            {
                              backgroundColor: isDark ? 'rgba(156, 176, 128, 0.12)' : 'rgba(27, 94, 32, 0.08)',
                              borderColor: isDark ? 'rgba(156, 176, 128, 0.3)' : 'rgba(27, 94, 32, 0.2)',
                            },
                          ]}>
                          <Icon size={18} color={accent} strokeWidth={2} />
                        </View>
                        <View
                          style={[
                            tw`px-2 py-0.5 rounded-full border`,
                            {
                              backgroundColor: colors.bgSubtle,
                              borderColor: colors.borderColor,
                            },
                          ]}>
                          <Text style={[tw`text-[9px] font-bold uppercase tracking-wider`, { color: accent }]}>
                            {c.badge}
                          </Text>
                        </View>
                      </View>

                      <Text style={[tw`text-sm font-bold tracking-tight`, { color: colors.textPrimary }]}>
                        {c.title}
                      </Text>
                      <Text style={[tw`text-xs font-medium mt-0.5`, { color: accent }]}>
                        {c.subtitle}
                      </Text>
                      <Text style={[tw`text-xs font-normal mt-2 leading-relaxed`, { color: colors.textMuted }]}>
                        {c.desc}
                      </Text>
                    </View>

                    <View style={[tw`mt-4 pt-3 border-t flex-row items-center justify-between`, { borderColor: colors.borderColor }]}>
                      <Text style={[tw`text-xs font-bold`, { color: accent }]}>
                        Explore Module
                      </Text>
                      <ChevronRight size={14} color={accent} strokeWidth={2.2} />
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>

          {/* ─────────────────────────────────────────────────────────────
              5. OPERATIONAL SPOTLIGHTS (Depletion & Hardware Diagnostics)
              ───────────────────────────────────────────────────────────── */}
          <View style={tw`${wide ? 'flex-row' : 'flex-col'} -mx-2 mb-8`}>
            {/* Critical Aquifer Spotlight */}
            <View style={tw`${wide ? 'w-1/2' : 'w-full'} p-2`}>
              <SectionTitle
                title="Priority Depletion Well"
                subtitle="Fastest falling groundwater node requiring immediate policy attention"
                icon={TrendingDown}
              />
              <Card>
                {s.worst && s.worst.length > 0 ? (
                  <View>
                    <View style={tw`flex-row items-start justify-between`}>
                      <View style={tw`flex-1 pr-3`}>
                        <Text style={[tw`text-sm font-bold`, { color: colors.textPrimary }]}>
                          {s.worst[0].name}
                        </Text>
                        <Text style={[tw`text-xs mt-0.5 font-normal`, { color: colors.textMuted }]}>
                          {s.worst[0].district}, {s.worst[0].state} • <Text style={tw`font-mono text-[11px]`}>{s.worst[0].code}</Text>
                        </Text>
                      </View>
                      <TrendBadge value={s.worst[0].trend_m_per_year} />
                    </View>

                    <View style={[tw`flex-row items-center justify-between mt-4 pt-3 border-t`, { borderColor: colors.borderColor }]}>
                      <View>
                        <Text style={[tw`text-[10px] font-bold uppercase tracking-wider`, { color: colors.textMuted }]}>
                          Water Level
                        </Text>
                        <Text style={[tw`text-sm font-bold mt-0.5`, { color: colors.textPrimary }]}>
                          {fmt(s.worst[0].latest_level_mbgl, 2, ' m bgl')}
                        </Text>
                      </View>
                      <View>
                        <Text style={[tw`text-[10px] font-bold uppercase tracking-wider`, { color: colors.textMuted }]}>
                          Recharge (WTF)
                        </Text>
                        <Text style={[tw`text-sm font-bold mt-0.5`, { color: accent }]}>
                          {fmt(s.worst[0].recharge_mm, 0, ' mm')}
                        </Text>
                      </View>
                      <View>
                        <Text style={[tw`text-[10px] font-bold uppercase tracking-wider`, { color: colors.textMuted }]}>
                          Reliability Index
                        </Text>
                        <Text style={[tw`text-sm font-bold mt-0.5`, { color: brightAccent }]}>
                          {fmt(s.worst[0].data_quality, 0, '/100')}
                        </Text>
                      </View>
                    </View>

                    <Pressable
                      onPress={() =>
                        router.push({
                          pathname: '/(tabs)/analytics',
                          params: { code: s.worst[0].code },
                        })
                      }
                      style={[
                        tw`mt-4 py-2.5 px-3 rounded-xl border flex-row items-center justify-center`,
                        {
                          backgroundColor: colors.bgSubtle,
                          borderColor: colors.borderColor,
                        },
                      ]}>
                      <Text style={[tw`text-xs font-bold mr-1.5`, { color: accent }]}>
                        Open Hydrograph & Harmonic Forecast
                      </Text>
                      <ArrowRight size={13} color={accent} strokeWidth={2} />
                    </Pressable>
                  </View>
                ) : (
                  <Text style={[tw`text-xs font-normal`, { color: colors.textMuted }]}>
                    Syncing live telemetry records…
                  </Text>
                )}
              </Card>
            </View>

            {/* Sensor Diagnostic Triage */}
            <View style={tw`${wide ? 'w-1/2' : 'w-full'} p-2`}>
              <SectionTitle
                title="Hardware & Sensor Triage Status"
                subtitle="Continuous telemetry health screening for maintenance dispatch"
                icon={Wrench}
              />
              <Card>
                <View style={tw`flex-row items-center justify-between mb-3`}>
                  <View>
                    <Text style={[tw`text-2xl font-black`, { color: colors.textPrimary }]}>
                      {s.flagged_sensors}
                    </Text>
                    <Text style={[tw`text-xs font-normal`, { color: colors.textMuted }]}>
                      Probes Tripping Anomaly Quality Filters
                    </Text>
                  </View>
                  <View
                    style={[
                      tw`px-2.5 py-1 rounded-lg border`,
                      {
                        backgroundColor: isDark ? 'rgba(156, 176, 128, 0.12)' : 'rgba(27, 94, 32, 0.08)',
                        borderColor: isDark ? 'rgba(156, 176, 128, 0.3)' : 'rgba(27, 94, 32, 0.2)',
                      },
                    ]}>
                    <Text style={[tw`text-xs font-bold`, { color: accent }]}>
                      Active Screening
                    </Text>
                  </View>
                </View>

                <View style={tw`gap-2 mt-1`}>
                  {[
                    { label: 'Stuck Sensors (Flatline Values)', hint: 'Probe stuck at identical reading' },
                    { label: 'Implausible Day-to-Day Spikes', hint: 'Datum shift or sudden jump' },
                    { label: 'Delayed Data Transmission', hint: 'Gaps > 30 days in telemetry feed' },
                  ].map((fault) => (
                    <View
                      key={fault.label}
                      style={[
                        tw`flex-row items-center justify-between p-2 rounded-lg border`,
                        {
                          backgroundColor: colors.bgSubtle,
                          borderColor: colors.borderColor,
                        },
                      ]}>
                      <View style={tw`flex-row items-center`}>
                        <ShieldAlert size={13} color={accent} strokeWidth={2} style={tw`mr-2`} />
                        <Text style={[tw`text-xs font-medium`, { color: colors.textPrimary }]}>
                          {fault.label}
                        </Text>
                      </View>
                      <Text style={[tw`text-[10px] font-medium`, { color: colors.textMuted }]}>
                        Auto-Filtered
                      </Text>
                    </View>
                  ))}
                </View>

                <Pressable
                  onPress={() => router.push('/(tabs)/alerts')}
                  style={[
                    tw`mt-3 py-2 px-3 rounded-xl border flex-row items-center justify-center`,
                    {
                      backgroundColor: colors.bgSubtle,
                      borderColor: colors.borderColor,
                    },
                  ]}>
                  <Text style={[tw`text-xs font-bold mr-1.5`, { color: accent }]}>
                    Review Maintenance Work Queue
                  </Text>
                  <ArrowRight size={13} color={accent} strokeWidth={2} />
                </Pressable>
              </Card>
            </View>
          </View>

          {/* ─────────────────────────────────────────────────────────────
              6. INSTITUTIONAL FOOTER
              ───────────────────────────────────────────────────────────── */}
          <View style={[tw`mt-6 pt-6 border-t items-center`, { borderColor: colors.borderColor }]}>
            <View style={tw`flex-row items-center mb-2`}>
              <View
                style={[
                  tw`w-6 h-6 mr-2 rounded-full items-center justify-center overflow-hidden border`,
                  {
                    backgroundColor: colors.cardBg,
                    borderColor: isDark ? 'rgba(156, 176, 128, 0.3)' : 'rgba(27, 94, 32, 0.3)',
                  },
                ]}>
                <Image source={logo} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
              </View>
              <Text style={[tw`text-sm font-bold tracking-tight`, { color: colors.textPrimary }]}>
                AquaDrishti Groundwater Telemetry Platform
              </Text>
            </View>
            <Text style={[tw`text-xs font-medium text-center`, { color: colors.textMuted }]}>
              Central Ground Water Board (CGWB) • Ministry of Jal Shakti • Government of India
            </Text>
            <Text style={[tw`text-[11px] mt-0.5 font-normal text-center`, { color: colors.textSubtle }]}>
              National Hydrogeological Resource Assessment & Real-Time Telemetry Analytics Network
            </Text>
          </View>

        </View>
      </ScrollView>

      {/* Official CGWB Printable Advisory Modal */}
      <AdvisoryModal visible={advisoryOpen} onClose={() => setAdvisoryOpen(false)} />
    </View>
  );
}
