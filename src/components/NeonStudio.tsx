import React, { useState, useMemo, useRef } from 'react';
import { 
  Sparkles, 
  Layers, 
  Maximize2, 
  Power, 
  Sun, 
  Moon, 
  Download, 
  ShoppingBag, 
  Check, 
  Plus, 
  Trash2, 
  ShieldCheck, 
  Truck, 
  Sliders, 
  HelpCircle, 
  AlignLeft, 
  AlignCenter, 
  AlignRight,
  Info
} from 'lucide-react';
import { NEON_COLORS, NEON_FONTS, BACKGROUND_THEMES } from '../data/neonData';
import { CustomSignConfig, CartItem } from '../types';
import { calculateCustomPrice, formatAUD, SIZE_TIERS } from '../utils/pricing';

interface NeonStudioProps {
  onAddToCart: (item: CartItem) => void;
  onOpenQuoteModal: () => void;
}

export const NeonStudio: React.FC<NeonStudioProps> = ({ onAddToCart, onOpenQuoteModal }) => {
  // Config state
  const [lines, setLines] = useState<string[]>(['Better', 'Together']);
  const [fontId, setFontId] = useState<string>('sacramento');
  const [colorId, setColorId] = useState<string>('warm-white');
  const [sizeKey, setSizeKey] = useState<'small' | 'medium' | 'large' | 'xlarge' | 'supersize'>('medium');
  const [backingStyle, setBackingStyle] = useState<'cut-to-shape' | 'full-rectangle' | 'stand-base' | 'cut-to-letter'>('cut-to-shape');
  const [backingColor, setBackingColor] = useState<'clear' | 'gloss-black' | 'mirror-gold' | 'mirror-silver'>('clear');
  const [isOutdoor, setIsOutdoor] = useState<boolean>(false);
  const [dimmerType, setDimmerType] = useState<'standard-touch' | 'wireless-remote' | 'smart-wifi'>('standard-touch');
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right'>('center');
  const [backgroundId, setBackgroundId] = useState<string>('brick');
  
  // Interactive view controls
  const [isPowerOn, setIsPowerOn] = useState<boolean>(true);
  const [isNightMode, setIsNightMode] = useState<boolean>(true);
  const [brightness, setBrightness] = useState<number>(100);
  const [addedToast, setAddedToast] = useState<boolean>(false);

  const previewCanvasRef = useRef<HTMLDivElement>(null);

  // Selected entities
  const selectedColor = useMemo(() => {
    return NEON_COLORS.find(c => c.id === colorId) || NEON_COLORS[0];
  }, [colorId]);

  const selectedFont = useMemo(() => {
    return NEON_FONTS.find(f => f.id === fontId) || NEON_FONTS[0];
  }, [fontId]);

  const selectedBg = useMemo(() => {
    return BACKGROUND_THEMES.find(b => b.id === backgroundId) || BACKGROUND_THEMES[0];
  }, [backgroundId]);

  // Pricing & dimensions calculations
  const signConfig: Partial<CustomSignConfig> = {
    lines,
    fontId,
    colorId,
    sizeKey,
    backingStyle,
    backingColor,
    isOutdoor,
    dimmerType,
    textAlign
  };

  const calculated = useMemo(() => {
    return calculateCustomPrice(signConfig);
  }, [signConfig]);

  // Line helpers
  const handleLineChange = (index: number, val: string) => {
    const updated = [...lines];
    updated[index] = val;
    setLines(updated);
  };

  const addLine = () => {
    if (lines.length < 4) {
      setLines([...lines, 'Neon Vibe']);
    }
  };

  const removeLine = (index: number) => {
    if (lines.length > 1) {
      setLines(lines.filter((_, i) => i !== index));
    }
  };

  // Add to cart handler
  const handleAddToCart = () => {
    const dimmerLabel = 
      dimmerType === 'wireless-remote' ? 'Wireless RF Remote (+ $25)' :
      dimmerType === 'smart-wifi' ? 'Smart WiFi Phone Control (+ $45)' : 'Free Touch Dimmer';

    const item: CartItem = {
      id: `custom-${Date.now()}`,
      title: `Custom Neon: "${lines.join(' / ')}"`,
      type: 'custom',
      priceAUD: calculated.totalPriceAUD,
      quantity: 1,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      fontName: selectedFont.name,
      text: lines.join('\n'),
      sizeName: SIZE_TIERS[sizeKey].name,
      dimensions: `${calculated.widthCm}cm × ${calculated.heightCm}cm (${calculated.widthInches}" × ${calculated.heightInches}")`,
      backingStyle: `${backingStyle} (${backingColor})`,
      isOutdoor,
      dimmerName: dimmerLabel,
    };

    onAddToCart(item);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 3000);
  };

  // Calculate dynamic glow style based on brightness and power state
  const neonGlowStyle: React.CSSProperties = useMemo(() => {
    if (!isPowerOn) {
      return {
        color: '#64748b',
        textShadow: 'none',
        opacity: 0.5,
        fontFamily: selectedFont.fontFamily,
      };
    }

    const bFactor = brightness / 100;
    const alphaPrimary = Math.min(1, 0.9 * bFactor);
    const alphaSecondary = Math.min(1, 0.6 * bFactor);

    return {
      color: isNightMode ? selectedColor.tubeColor : selectedColor.hex,
      fontFamily: selectedFont.fontFamily,
      textShadow: `
        0 0 ${4 * bFactor}px #ffffff,
        0 0 ${12 * bFactor}px ${selectedColor.hex},
        0 0 ${28 * bFactor}px ${selectedColor.hex},
        0 0 ${55 * bFactor}px ${selectedColor.glowColor},
        0 0 ${90 * bFactor}px ${selectedColor.glowColor}
      `,
      filter: `drop-shadow(0 0 ${10 * bFactor}px ${selectedColor.hex})`,
      transition: 'all 0.2s ease-out',
    };
  }, [isPowerOn, brightness, selectedColor, selectedFont, isNightMode]);

  return (
    <section id="custom-neon-studio" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-pink-400" />
          Interactive Custom Neon Sign Studio
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
          Design Your Neon in <span className="bg-gradient-to-r from-pink-400 via-purple-300 to-cyan-300 bg-clip-text text-transparent">Real-Time</span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-3">
          Handcrafted in Melbourne with premium 12V LED silicone flex. Instant pricing in AUD, free touch dimmer, and free Australia-wide express shipping.
        </p>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT / CENTER: The Interactive Neon Live Preview Box (Sticky on large screens) */}
        <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-28">
          
          {/* Main Visualizer Stage */}
          <div 
            ref={previewCanvasRef}
            className={`relative w-full rounded-2xl overflow-hidden border border-slate-800 shadow-2xl transition-colors duration-500 aspect-[4/3] sm:aspect-[16/10] flex flex-col justify-between p-6 ${selectedBg.bgClass}`}
            style={{
              boxShadow: isPowerOn ? `0 20px 50px -15px ${selectedColor.hex}25` : '0 20px 50px -15px rgba(0,0,0,0.5)'
            }}
          >
            {/* Ambient Lighting Overlay for Day/Night simulation */}
            <div 
              className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
                isNightMode ? 'bg-black/40' : 'bg-slate-900/10 backdrop-brightness-125'
              }`} 
            />

            {/* Top Stage Controls Bar */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md p-1 rounded-xl border border-slate-700/60 text-xs">
                {/* On / Off Power Button */}
                <button
                  onClick={() => setIsPowerOn(!isPowerOn)}
                  className={`px-2.5 py-1 rounded-lg font-medium flex items-center gap-1 transition-all ${
                    isPowerOn ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/50' : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                  title="Toggle Neon Power"
                  id="studio-power-btn"
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>{isPowerOn ? 'ON' : 'OFF'}</span>
                </button>

                {/* Day / Night Ambience Toggle */}
                <button
                  onClick={() => setIsNightMode(!isNightMode)}
                  className={`p-1.5 rounded-lg transition-all ${
                    isNightMode ? 'bg-slate-800 text-amber-300' : 'bg-slate-700 text-amber-400'
                  }`}
                  title="Toggle Day/Night Preview"
                  id="studio-ambience-btn"
                >
                  {isNightMode ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Background Theme Selector Pills */}
              <div className="flex items-center gap-1 bg-slate-900/80 backdrop-blur-md p-1 rounded-xl border border-slate-700/60 overflow-x-auto max-w-[240px] sm:max-w-none">
                {BACKGROUND_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setBackgroundId(theme.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-lg whitespace-nowrap transition-all ${
                      backgroundId === theme.id 
                        ? 'bg-slate-700 text-white shadow-sm' 
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {theme.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Center Neon Text Rendering Zone */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6 px-4">
              {/* Backing Acrylic Simulation Plate */}
              <div 
                className={`relative px-8 py-6 rounded-2xl transition-all duration-300 flex flex-col items-center justify-center max-w-full ${
                  backingStyle === 'cut-to-shape' ? 'border border-white/10 acrylic-sheen rounded-3xl' :
                  backingStyle === 'full-rectangle' ? 'border border-white/20 acrylic-sheen rounded-lg shadow-lg' :
                  backingStyle === 'stand-base' ? 'border-b-4 border-slate-400 acrylic-sheen pb-8' :
                  'border-0'
                } ${
                  backingColor === 'gloss-black' ? 'bg-black/85 backdrop-blur-md' :
                  backingColor === 'mirror-gold' ? 'bg-gradient-to-br from-amber-500/20 via-yellow-400/10 to-amber-600/30' :
                  backingColor === 'mirror-silver' ? 'bg-gradient-to-br from-slate-200/20 via-slate-400/10 to-slate-300/30' :
                  ''
                }`}
              >
                {/* Neon Tube Lines */}
                <div 
                  className={`space-y-1 sm:space-y-2 select-none tracking-normal leading-tight break-words max-w-full text-center ${
                    textAlign === 'left' ? 'text-left' : textAlign === 'right' ? 'text-right' : 'text-center'
                  }`}
                  style={neonGlowStyle}
                >
                  {lines.map((line, idx) => (
                    <div 
                      key={idx} 
                      className="text-3xl sm:text-5xl md:text-6xl font-normal transition-all"
                    >
                      {line.trim().length > 0 ? line : '—'}
                    </div>
                  ))}
                </div>

                {/* Cable & Standoff Screws visual flair */}
                {backingStyle !== 'cut-to-letter' && (
                  <>
                    <div className="absolute top-2 left-2 w-2.5 h-2.5 rounded-full bg-slate-400/60 border border-slate-200/40 shadow-inner" />
                    <div className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-slate-400/60 border border-slate-200/40 shadow-inner" />
                    <div className="absolute bottom-2 left-2 w-2.5 h-2.5 rounded-full bg-slate-400/60 border border-slate-200/40 shadow-inner" />
                    <div className="absolute bottom-2 right-2 w-2.5 h-2.5 rounded-full bg-slate-400/60 border border-slate-200/40 shadow-inner" />
                  </>
                )}
              </div>
            </div>

            {/* Bottom Dimension & Spec Badge */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
              <div className="flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 text-slate-300 font-medium">
                <span className="text-pink-400 font-bold">Est. Size:</span>
                <span>{calculated.widthCm}cm × {calculated.heightCm}cm</span>
                <span className="text-slate-500">({calculated.widthInches}" × {calculated.heightInches}")</span>
              </div>

              {/* Brightness Dimmer Slider */}
              {isPowerOn && (
                <div className="flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 text-slate-300">
                  <Sliders className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-[11px] text-slate-400">Dimmer:</span>
                  <input
                    type="range"
                    min="15"
                    max="100"
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-16 sm:w-20 accent-pink-500 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
                    id="studio-brightness-slider"
                  />
                  <span className="text-[11px] font-mono text-pink-300 w-7 text-right">{brightness}%</span>
                </div>
              )}
            </div>

          </div>

          {/* Quick Perks Strip */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs text-slate-400 bg-slate-900/60 border border-slate-800/80 p-3 rounded-xl">
            <div className="flex items-center justify-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-pink-400" />
              <span>Free AU Delivery</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>2-Year Warranty</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Dimmer Included</span>
            </div>
          </div>

        </div>

        {/* RIGHT: Customizer Control Panel */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
          
          {/* STEP 1: Text Inputs */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center text-[11px]">1</span>
                Enter Your Text
              </label>
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
                <button
                  onClick={() => setTextAlign('left')}
                  className={`p-1 rounded ${textAlign === 'left' ? 'bg-slate-800 text-pink-400' : 'text-slate-500'}`}
                  title="Align Left"
                >
                  <AlignLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setTextAlign('center')}
                  className={`p-1 rounded ${textAlign === 'center' ? 'bg-slate-800 text-pink-400' : 'text-slate-500'}`}
                  title="Align Center"
                >
                  <AlignCenter className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setTextAlign('right')}
                  className={`p-1 rounded ${textAlign === 'right' ? 'bg-slate-800 text-pink-400' : 'text-slate-500'}`}
                  title="Align Right"
                >
                  <AlignRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {lines.map((line, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      maxLength={24}
                      value={line}
                      onChange={(e) => handleLineChange(idx, e.target.value)}
                      placeholder={`Line ${idx + 1} text...`}
                      className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all"
                      id={`studio-text-input-${idx}`}
                    />
                    <span className="absolute right-3 top-2.5 text-[10px] font-mono text-slate-500">
                      {line.length}/24
                    </span>
                  </div>
                  {lines.length > 1 && (
                    <button
                      onClick={() => removeLine(idx)}
                      className="p-2.5 rounded-xl bg-slate-800/80 text-slate-400 hover:text-red-400 hover:bg-red-500/10 border border-slate-700 transition-colors"
                      title="Remove line"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}

              {lines.length < 4 && (
                <button
                  onClick={addLine}
                  className="w-full py-2 px-3 rounded-xl border border-dashed border-slate-700 hover:border-pink-500/50 text-slate-400 hover:text-pink-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all bg-slate-950/40"
                  id="studio-add-line-btn"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Another Line (+ $45)
                </button>
              )}
            </div>
          </div>

          {/* STEP 2: Font Selection */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center text-[11px]">2</span>
                Choose Font Style ({NEON_FONTS.length})
              </label>
              <span className="text-[11px] text-pink-400 font-medium">{selectedFont.name}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
              {NEON_FONTS.map((font) => {
                const isSelected = font.id === fontId;
                return (
                  <button
                    key={font.id}
                    onClick={() => setFontId(font.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all relative ${
                      isSelected 
                        ? 'bg-pink-950/40 border-pink-500 ring-1 ring-pink-500/50' 
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <div 
                      className="text-base truncate mb-1 text-white"
                      style={{ fontFamily: font.fontFamily }}
                    >
                      {lines[0] || font.sampleText}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {font.name.split(' ')[0]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 3: Color Palette */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center text-[11px]">3</span>
                Select Neon Color
              </label>
              <span className="text-xs font-bold" style={{ color: selectedColor.hex }}>
                {selectedColor.name}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {NEON_COLORS.map((c) => {
                const isSelected = c.id === colorId;
                return (
                  <button
                    key={c.id}
                    onClick={() => setColorId(c.id)}
                    title={c.name}
                    className={`group relative aspect-square rounded-xl flex items-center justify-center transition-all ${
                      isSelected ? 'ring-2 ring-white scale-110 shadow-lg' : 'hover:scale-105 opacity-85 hover:opacity-100'
                    }`}
                    style={{
                      backgroundColor: c.hex,
                      boxShadow: isSelected ? `0 0 15px ${c.hex}` : 'none'
                    }}
                  >
                    {isSelected && <Check className="w-4 h-4 text-slate-950 stroke-[3]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 4: Sizing & Sizing Tiers */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center text-[11px]">4</span>
                Select Size Tier
              </label>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(Object.keys(SIZE_TIERS) as Array<keyof typeof SIZE_TIERS>).map((key) => {
                const tier = SIZE_TIERS[key];
                const isSelected = sizeKey === key;
                return (
                  <button
                    key={key}
                    onClick={() => setSizeKey(key)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-purple-950/40 border-purple-500 ring-1 ring-purple-500/50'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-xs text-white">{tier.name}</div>
                    <div className="text-[11px] text-slate-400">{tier.label}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 5: Backing Acrylic & Options */}
          <div className="space-y-3 pt-2 border-t border-slate-800">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              {/* Backing Style */}
              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">
                  Acrylic Cut Style
                </label>
                <select
                  value={backingStyle}
                  onChange={(e) => setBackingStyle(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-pink-500"
                >
                  <option value="cut-to-shape">Cut to Shape (Most Popular)</option>
                  <option value="full-rectangle">Full Rectangle Board</option>
                  <option value="cut-to-letter">Cut to Letter (Hollow)</option>
                  <option value="stand-base">Table Stand / Desk Base (+ $40)</option>
                </select>
              </div>

              {/* Backing Color */}
              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">
                  Acrylic Backing Color
                </label>
                <select
                  value={backingColor}
                  onChange={(e) => setBackingColor(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-pink-500"
                >
                  <option value="clear">Crystal Clear Transparent</option>
                  <option value="gloss-black">Glossy Black Acrylic (+ $30)</option>
                  <option value="mirror-gold">Mirror Gold Acrylic (+ $50)</option>
                  <option value="mirror-silver">Mirror Silver Acrylic (+ $50)</option>
                </select>
              </div>

            </div>

            {/* Outdoor IP67 & Dimmer Options */}
            <div className="space-y-2 pt-2">
              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer hover:border-slate-700">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isOutdoor}
                    onChange={(e) => setIsOutdoor(e.target.checked)}
                    className="w-4 h-4 accent-pink-500 rounded cursor-pointer"
                  />
                  <div>
                    <div className="text-xs font-semibold text-white">IP67 Outdoor Waterproofing</div>
                    <div className="text-[10px] text-slate-400">Hermetically sealed for alfresco & shopfront weather (+ $65)</div>
                  </div>
                </div>
                <span className="text-xs font-bold text-pink-400">+$65</span>
              </label>

              {/* Controller selector */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="text-xs font-semibold text-white flex items-center justify-between">
                  <span>Controller & Dimmer</span>
                  <span className="text-[10px] text-emerald-400 font-medium">Free Dimmer Included</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  <button
                    type="button"
                    onClick={() => setDimmerType('standard-touch')}
                    className={`p-2 rounded-lg text-[11px] font-medium border transition-all ${
                      dimmerType === 'standard-touch' 
                        ? 'bg-pink-500/20 border-pink-500 text-pink-300' 
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    Touch Dimmer
                    <div className="text-[9px] text-emerald-400 font-bold">FREE</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDimmerType('wireless-remote')}
                    className={`p-2 rounded-lg text-[11px] font-medium border transition-all ${
                      dimmerType === 'wireless-remote' 
                        ? 'bg-pink-500/20 border-pink-500 text-pink-300' 
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    RF Remote
                    <div className="text-[9px] text-pink-400">+$25</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDimmerType('smart-wifi')}
                    className={`p-2 rounded-lg text-[11px] font-medium border transition-all ${
                      dimmerType === 'smart-wifi' 
                        ? 'bg-pink-500/20 border-pink-500 text-pink-300' 
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    Smart WiFi App
                    <div className="text-[9px] text-pink-400">+$45</div>
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Pricing Summary & Checkout Button */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
                  Total Price (AUD)
                </span>
                <span className="text-3xl font-black text-white">
                  {formatAUD(calculated.totalPriceAUD)}
                </span>
                <span className="text-[11px] text-emerald-400 ml-2 font-medium">Free AU Express Delivery</span>
              </div>
              <div className="text-right text-xs text-slate-400">
                <div>or 4 × {formatAUD(calculated.totalPriceAUD / 4)} with <strong className="text-white">Afterpay</strong></div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                onClick={handleAddToCart}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 hover:from-pink-600 hover:to-purple-700 text-white shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-all flex items-center justify-center gap-2 transform active:scale-95"
                id="studio-add-cart-btn"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag • {formatAUD(calculated.totalPriceAUD)}</span>
              </button>

              <button
                onClick={onOpenQuoteModal}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all flex items-center justify-center gap-2"
                id="studio-custom-quote-btn"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Need Custom Logo / 3D?</span>
              </button>
            </div>

            {/* Added Toast Notification */}
            {addedToast && (
              <div className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-2 animate-bounce">
                <Check className="w-4 h-4 text-emerald-400" />
                Added to your cart! Ready to review.
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
