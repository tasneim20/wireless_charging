import { useState } from 'react';
import { ChevronLeft, ChevronRight, Radio, Zap, Waves, History, Settings, Network, Smartphone, Watch, Car, TrendingUp, AlertTriangle, Users, Cable, Battery, RefreshCw, Wifi } from 'lucide-react';
import { ImageWithFallback } from './components/ImageWithFallback';

const slides = [
  {
    id: 1,
    type: 'cover',
    title: 'Wireless Charging Technology',
    subtitle: 'Wireless Networks Application',
    background: 'https://images.unsplash.com/photo-1750365919878-2735d30fa3d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920'
  },
  {
    id: 3,
    type: 'content',
    title: 'Definition of Wireless Charging',
    content: [
      'Wireless charging (inductive charging): transferring electrical energy from a power source to a device without physical connectors',
      'Uses electromagnetic fields to transfer energy between two objects through electromagnetic induction',
      'Consists of two main components: transmitter coil and receiver coil',
      'Energy transfer occurs when coils are aligned and within optimal range',
      'Common standards: Qi, PMA (Power Matters Alliance), AirFuel'
    ],
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1766639214308-759e9993574d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
  },
  {
    id: 19,
    type: 'wireless-types',
    title: 'Types of Wireless Charging',
    types: [
      {
        icon: Zap,
        title: 'Inductive Charging',
        desc: 'The most common type of wireless charging. It works using electromagnetic coils and requires the device to be placed very close to the charger.',
        color: 'cyan'
      },
      {
        icon: Waves,
        title: 'Resonant Charging',
        desc: 'Uses magnetic resonance to allow slightly longer distance charging and can support multiple devices.',
        color: 'purple'
      },
      {
        icon: Wifi,
        title: 'Radio Frequency (RF) Charging',
        desc: 'Uses radio waves to transfer energy over longer distances, suitable for low-power devices like sensors.',
        color: 'blue'
      }
    ]
  },
  {
    id: 16,
    type: 'consortium',
    title: 'Wireless Power Consortium',
    content: [
      'Global organization established to develop and standardize wireless charging technologies',
      'Responsible for creating the Qi standard used in smartphones and smart devices',
      'Major technology companies: Apple, Samsung, Google, Huawei'
    ],
    goals: [
      'Make wireless chargers compatible with different devices',
      'Improve the speed, efficiency, and safety of wireless charging',
      'Develop new standards such as Qi2'
    ],
    icon: Users
  },
  {
    id: 17,
    type: 'charging-comparison',
    title: 'Types of Charging',
    subtitle: 'Traditional vs Wireless',
    chargingTypes: [
      {
        icon: Cable,
        title: 'Wired Charging',
        desc: 'Charging the device using a cable connected to a power source',
        features: ['Most common method', 'Fastest charging speed', 'Direct power transfer', 'Requires physical connection'],
        color: 'cyan'
      },
      {
        icon: Zap,
        title: 'Wireless Charging',
        desc: 'Charging without cables using electromagnetic induction technology (Qi standard)',
        features: ['No cable required', 'Convenient placement', 'Electromagnetic induction', 'Universal compatibility'],
        color: 'purple'
      }
    ],
    icon: Battery
  },
  {
    id: 18,
    type: 'advanced-charging',
    title: 'Advanced Charging Technologies',
    chargingTypes: [
      {
        icon: Battery,
        title: 'Fast Charging',
        desc: 'Delivers higher power to charge devices in shorter time',
        specs: ['Power: 20W - 100W+', 'Time: 50% in 15-30 mins', 'USB-PD / Quick Charge'],
        color: 'blue'
      },
      {
        icon: RefreshCw,
        title: 'Reverse Wireless Charging',
        desc: 'Smartphone wirelessly charges other devices',
        specs: ['Power: 3W - 10W', 'Devices: Earbuds, Watches', 'Battery sharing feature'],
        color: 'pink'
      }
    ],
    icon: Zap
  },
  {
    id: 7,
    type: 'process-improved',
    title: 'How Wireless Charging Works',
    subtitle: 'Energy Transfer Process',
    steps: [
      { num: 1, text: 'AC power supplied to transmitter coil', icon: Zap },
      { num: 2, text: 'Transmitter coil generates alternating magnetic field', icon: Radio },
      { num: 3, text: 'Magnetic field extends to receiver coil in device', icon: Waves },
      { num: 4, text: 'Receiver coil converts magnetic field to AC current', icon: RefreshCw },
      { num: 5, text: 'Rectifier converts AC to DC voltage', icon: Settings },
      { num: 6, text: 'Voltage regulator ensures safe charging voltage', icon: Battery },
      { num: 7, text: 'Battery management system charges battery', icon: Battery }
    ]
  },
  {
    id: 8,
    type: 'content',
    title: 'Free Space Loss',
    content: [
      'Free Space Path Loss (FSPL): attenuation of EM wave intensity over distance',
      'Formula: FSPL (dB) = 20 log₁₀(d) + 20 log₁₀(f) + 32.45',
      'd = distance in kilometers, f = frequency in MHz',
      'Energy spreads over larger area as it propagates',
      'In wireless charging: efficiency decreases exponentially with distance',
      'Typical charging distance: 5-40mm for optimal efficiency'
    ],
    icon: Radio,
    formula: true
  },
  {
    id: 9,
    type: 'content',
    title: 'Path Loss and Distance Effect',
    content: [
      'Path loss increases with square of distance (inverse-square law)',
      'Power received: Pr = Pt × (λ / 4πd)²',
      'Misalignment between coils causes additional losses',
      'Efficiency drops from 80% at 5mm to 20% at 40mm',
      'Resonant coupling can extend effective range',
      'Foreign object detection prevents energy waste and safety hazards'
    ],
    icon: TrendingUp,
    formula: true
  },
  {
    id: 11,
    type: 'applications',
    title: 'Applications of Wireless Charging',
    applications: [
      { icon: Smartphone, title: 'Smartphones', desc: 'iPhone, Samsung Galaxy, Google Pixel' },
      { icon: Watch, title: 'Wearables', desc: 'Smartwatches, fitness trackers, earbuds' },
      { icon: Car, title: 'Electric Vehicles', desc: 'Wireless EV charging pads (up to 11kW)' }
    ],
    images: [
      'https://images.unsplash.com/photo-1773414422200-f4f010aea345?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      'https://images.unsplash.com/photo-1636569713946-cd687486f6b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      'https://images.unsplash.com/photo-1672542128826-5f0d578713d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
    ]
  },
  {
    id: 12,
    type: 'content',
    title: 'Advantages of Wireless Charging',
    content: [
      'Convenience: No cables required, easy device placement',
      'Durability: Eliminates wear on physical connectors',
      'Safety: Reduced risk of electric shock, sealed ports',
      'Universal compatibility: Multi-device charging pads',
      'Water resistance: Enables better device sealing',
      'Reduced e-waste: Fewer broken cables',
      'Aesthetic: Cleaner setup without cable clutter'
    ],
    icon: TrendingUp,
    positive: true
  },
  {
    id: 13,
    type: 'content',
    title: 'Disadvantages of Wireless Charging',
    content: [
      'Energy loss: 20-40% efficiency loss compared to wired (heat generation)',
      'Slower charging: Lower power transfer rates (5-15W vs 20-100W wired)',
      'Heat generation: Reduced battery lifespan due to thermal stress',
      'Positioning sensitivity: Requires precise coil alignment',
      'Cost: More expensive than wired charging solutions',
      'Distance limitation: Device must be in close contact',
      'Compatibility: Not all devices support wireless charging'
    ],
    icon: AlertTriangle,
    negative: true
  },
  {
    id: 14,
    type: 'content',
    title: 'Future of Wireless Charging',
    content: [
      'Long-range wireless power: Resonant beam charging (1-10 meters)',
      'Higher power delivery: 50W+ for laptops, 100kW+ for EVs',
      'Improved efficiency: GaN (Gallium Nitride) technology reducing losses',
      'Spatial freedom: Multi-device, multi-angle charging surfaces',
      'Integration: Built into furniture, vehicles, public spaces',
      'Standardization: Universal wireless charging protocols',
      'Smart charging: AI-optimized power delivery and device recognition'
    ],
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1750365920056-d4b4ca73fbaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    future: true
  },
  {
    id: 15,
    type: 'conclusion',
    title: 'Conclusion',
    content: [
      'Wireless charging is a practical application of electromagnetic induction and wireless network principles',
      'Technology builds on fundamental EM theory from Faraday, Maxwell, and Hertz',
      'Trade-offs between convenience and efficiency must be considered',
      'Rapidly evolving field with significant potential for innovation',
      'Future developments will address current limitations in range, speed, and efficiency'
    ],
    icon: Zap
  }
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const slide = slides[currentSlide];

  // Helper function to bold important keywords
  const formatText = (text: string) => {
    const keywords = [
      'Wireless charging', 'inductive charging', 'electromagnetic', 'transmitter coil', 'receiver coil',
      'Qi', 'PMA', 'AirFuel', 'FSPL', 'inverse-square law', 'efficiency', 'Faraday', 'Maxwell', 'Hertz',
      'Fast Charging', 'Reverse Wireless Charging', 'GaN', 'Resonant coupling', 'Foreign object detection',
      'Convenience', 'Durability', 'Safety', 'Energy loss', 'Heat generation', 'Positioning sensitivity'
    ];

    let formattedText = text;
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      formattedText = formattedText.replace(regex, `<strong>${keyword}</strong>`);
    });

    return formattedText;
  };

  return (
    <div className="size-full bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex flex-col overflow-hidden">
      {/* Slide Content */}
      <div className="flex-1 flex items-center justify-center p-8 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[120px] animate-pulse delay-1000" />
        </div>

        <div className="w-full max-w-6xl relative z-10">
          {slide.type === 'cover' && (
            <div className="text-center space-y-8 py-20">
              <div className="relative">
                <ImageWithFallback
                  src={slide.background}
                  alt="Wireless Technology"
                  className="absolute inset-0 w-full h-full object-cover opacity-10 blur-sm"
                />
                <div className="relative space-y-6">
                  <div className="inline-block p-4 bg-cyan-500/10 rounded-full border border-cyan-500/30 backdrop-blur-sm">
                    <Zap className="w-20 h-20 text-cyan-400" strokeWidth={1.5} />
                  </div>
                  <h1 className="text-7xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-2xl">
                    {slide.title}
                  </h1>
                  <p className="text-3xl text-cyan-300/80">{slide.subtitle}</p>
                  <div className="pt-8">
                    <p className="text-2xl text-cyan-200 font-medium">Supervisor: Dr. Dua Mahmoud Alzaleq</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {slide.type === 'content' && (
            <div className="flex gap-8 items-start">
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4 mb-8">
                  {slide.icon && (
                    <div className={`p-3 rounded-xl ${slide.positive ? 'bg-green-500/10 border-green-500/30' : slide.negative ? 'bg-red-500/10 border-red-500/30' : 'bg-cyan-500/10 border-cyan-500/30'} border backdrop-blur-sm`}>
                      <slide.icon className={`w-8 h-8 ${slide.positive ? 'text-green-400' : slide.negative ? 'text-red-400' : 'text-cyan-400'}`} strokeWidth={1.5} />
                    </div>
                  )}
                  <h2 className="text-5xl font-bold text-white">{slide.title}</h2>
                </div>

                <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-8 shadow-2xl">
                  <ul className="space-y-5">
                    {slide.content?.map((item, index) => (
                      <li key={index} className="flex gap-4 text-lg text-slate-200 leading-relaxed">
                        <span className={`${slide.positive ? 'text-green-400' : slide.negative ? 'text-red-400' : 'text-cyan-400'} mt-1 text-xl`}>•</span>
                        <span dangerouslySetInnerHTML={{ __html: formatText(item) }} />
                      </li>
                    ))}
                  </ul>

                  {slide.formula && (
                    <div className="mt-6 p-6 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-xl border border-purple-500/20">
                      <p className="text-center text-2xl font-mono text-purple-300">
                        {slide.id === 5 && 'c = λ × f'}
                        {slide.id === 8 && 'FSPL (dB) = 20 log₁₀(d) + 20 log₁₀(f) + 32.45'}
                        {slide.id === 9 && 'Pr = Pt × (λ / 4πd)²'}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {slide.image && (
                <div className="w-80 flex-shrink-0">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
                    <ImageWithFallback
                      src={slide.image}
                      alt={slide.title}
                      className="relative w-full h-96 object-cover rounded-2xl border border-white/20 shadow-2xl"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {slide.type === 'wireless-types' && (
            <div className="space-y-8">
              <div className="text-center mb-10">
                <h2 className="text-6xl font-bold text-white mb-4">{slide.title}</h2>
                <div className="h-1 w-48 mx-auto bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" />
              </div>

              <div className="grid grid-cols-3 gap-8">
                {slide.types?.map((type, index) => {
                  const colorMap: any = {
                    cyan: { glow: 'bg-cyan-500/20', border: 'border-cyan-500/30', bg: 'bg-cyan-500/10', text: 'text-cyan-400', gradient: 'from-cyan-500' },
                    purple: { glow: 'bg-purple-500/20', border: 'border-purple-500/30', bg: 'bg-purple-500/10', text: 'text-purple-400', gradient: 'from-purple-500' },
                    blue: { glow: 'bg-blue-500/20', border: 'border-blue-500/30', bg: 'bg-blue-500/10', text: 'text-blue-400', gradient: 'from-blue-500' }
                  };
                  const c = colorMap[type.color];

                  return (
                    <div key={index} className="relative group">
                      <div className={`absolute -inset-1 ${c.glow} rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
                      <div className={`relative bg-slate-900/60 backdrop-blur-xl rounded-3xl border ${c.border} p-8 shadow-2xl h-full flex flex-col`}>
                        <div className="flex justify-center mb-6">
                          <div className={`p-5 rounded-2xl ${c.bg} border ${c.border}`}>
                            <type.icon className={`w-12 h-12 ${c.text}`} strokeWidth={2} />
                          </div>
                        </div>
                        <h3 className={`text-2xl font-bold text-center mb-4 ${c.text}`}>{type.title}</h3>
                        <p className="text-slate-300 text-center leading-relaxed flex-1">{type.desc}</p>
                        <div className={`mt-6 h-1 rounded-full bg-gradient-to-r ${c.gradient} to-purple-500 opacity-50`} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {slide.type === 'process-improved' && (
            <div className="space-y-8">
              <div className="text-center mb-10">
                <h2 className="text-6xl font-bold text-white mb-3">{slide.title}</h2>
                <p className="text-xl text-cyan-400">{slide.subtitle}</p>
                <div className="h-1 w-40 mx-auto bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full mt-4" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                {slide.steps?.map((step, index) => {
                  const colors = ['cyan', 'blue', 'purple', 'pink', 'cyan', 'blue', 'purple'];
                  const color = colors[index % colors.length];
                  const colorMap: any = {
                    cyan: { border: 'border-cyan-500/30', text: 'text-cyan-400', bg: 'bg-cyan-500/10', glow: 'bg-cyan-500/20' },
                    blue: { border: 'border-blue-500/30', text: 'text-blue-400', bg: 'bg-blue-500/10', glow: 'bg-blue-500/20' },
                    purple: { border: 'border-purple-500/30', text: 'text-purple-400', bg: 'bg-purple-500/10', glow: 'bg-purple-500/20' },
                    pink: { border: 'border-pink-500/30', text: 'text-pink-400', bg: 'bg-pink-500/10', glow: 'bg-pink-500/20' }
                  };
                  const c = colorMap[color];
                  const StepIcon = step.icon;

                  return (
                    <div key={index} className="relative group">
                      <div className={`absolute -inset-1 ${c.glow} rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity`} />
                      <div className={`relative bg-slate-900/50 backdrop-blur-xl rounded-3xl border ${c.border} p-6 shadow-2xl h-full`}>
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`flex-shrink-0 w-12 h-12 rounded-2xl ${c.bg} border ${c.border} flex items-center justify-center`}>
                            <span className={`text-xl font-bold ${c.text}`}>{step.num}</span>
                          </div>
                          <div className={`flex-shrink-0 p-3 ${c.bg} rounded-xl border ${c.border}`}>
                            <StepIcon className={`w-7 h-7 ${c.text}`} strokeWidth={1.5} />
                          </div>
                        </div>
                        <p className="text-lg text-slate-200 leading-relaxed">{step.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {slide.type === 'process' && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-8">
                {slide.icon && (
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 backdrop-blur-sm">
                    <slide.icon className="w-8 h-8 text-cyan-400" strokeWidth={1.5} />
                  </div>
                )}
                <h2 className="text-5xl font-bold text-white">{slide.title}</h2>
              </div>

              <div className="grid grid-cols-1 gap-5">
                {slide.steps?.map((step, index) => (
                  <div key={index} className="flex items-center gap-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-colors">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl">
                      {step.num}
                    </div>
                    <p className="text-xl text-slate-200">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {slide.type === 'consortium' && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-8">
                {slide.icon && (
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 backdrop-blur-sm">
                    <slide.icon className="w-8 h-8 text-cyan-400" strokeWidth={1.5} />
                  </div>
                )}
                <h2 className="text-5xl font-bold text-white">{slide.title}</h2>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-8 shadow-2xl">
                  <h3 className="text-2xl font-semibold text-cyan-300 mb-6">About WPC</h3>
                  <ul className="space-y-4">
                    {slide.content?.map((item, index) => (
                      <li key={index} className="flex gap-3 text-lg text-slate-200 leading-relaxed">
                        <span className="text-cyan-400 mt-1">•</span>
                        <span dangerouslySetInnerHTML={{ __html: formatText(item) }} />
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {['Apple', 'Samsung', 'Google', 'Huawei'].map((company) => (
                      <div key={company} className="px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-full border border-cyan-500/20">
                        <span className="text-cyan-300 font-medium">{company}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-8 shadow-2xl">
                  <h3 className="text-2xl font-semibold text-purple-300 mb-6">Their Goals</h3>
                  <ul className="space-y-4">
                    {slide.goals?.map((goal, index) => (
                      <li key={index} className="flex gap-3 text-lg text-slate-200 leading-relaxed">
                        <span className="text-purple-400 mt-1 text-xl">✓</span>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {slide.type === 'charging-comparison' && (
            <div className="space-y-10">
              <div className="text-center mb-8">
                <h2 className="text-6xl font-bold text-white mb-3">{slide.title}</h2>
                <p className="text-2xl text-cyan-400">{slide.subtitle}</p>
              </div>

              <div className="grid grid-cols-2 gap-12 items-stretch">
                {slide.chargingTypes?.map((type, index) => {
                  const isWired = type.color === 'cyan';
                  const isWireless = type.color === 'purple';

                  return (
                    <div key={index} className="relative group">
                      {/* Animated background glow */}
                      <div className={`absolute -inset-2 ${isWired ? 'bg-cyan-500/20' : 'bg-purple-500/20'} rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-100 transition-all duration-700`} />

                      {/* Main card */}
                      <div className={`relative bg-gradient-to-br ${isWired ? 'from-slate-900/90 to-cyan-900/20' : 'from-slate-900/90 to-purple-900/20'} backdrop-blur-xl rounded-3xl border-2 ${isWired ? 'border-cyan-500/30' : 'border-purple-500/30'} p-10 shadow-2xl hover:scale-[1.02] transition-transform duration-500 h-full flex flex-col`}>

                        {/* Icon with animated ring */}
                        <div className="flex justify-center mb-8">
                          <div className="relative">
                            <div className={`absolute inset-0 ${isWired ? 'bg-cyan-500' : 'bg-purple-500'} rounded-full blur-xl opacity-40 animate-pulse`} />
                            <div className={`relative w-28 h-28 rounded-full ${isWired ? 'bg-gradient-to-br from-cyan-500/20 to-cyan-600/10' : 'bg-gradient-to-br from-purple-500/20 to-purple-600/10'} border-2 ${isWired ? 'border-cyan-400/50' : 'border-purple-400/50'} flex items-center justify-center group-hover:rotate-12 transition-transform duration-500`}>
                              <type.icon className={`w-14 h-14 ${isWired ? 'text-cyan-400' : 'text-purple-400'}`} strokeWidth={2} />
                            </div>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className={`text-4xl font-bold text-center mb-4 ${isWired ? 'text-cyan-300' : 'text-purple-300'}`}>
                          {type.title}
                        </h3>

                        {/* Description */}
                        <p className="text-lg text-slate-300 text-center mb-8 leading-relaxed px-4">
                          {type.desc}
                        </p>

                        {/* Features list */}
                        <div className={`mt-auto pt-6 border-t ${isWired ? 'border-cyan-500/20' : 'border-purple-500/20'}`}>
                          <ul className="space-y-3">
                            {type.features?.map((feature, idx) => (
                              <li key={idx} className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${isWired ? 'bg-cyan-400' : 'bg-purple-400'} shadow-lg ${isWired ? 'shadow-cyan-400/50' : 'shadow-purple-400/50'}`} />
                                <span className="text-slate-200">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Bottom accent */}
                        <div className={`mt-6 h-1 rounded-full bg-gradient-to-r ${isWired ? 'from-transparent via-cyan-500 to-transparent' : 'from-transparent via-purple-500 to-transparent'} opacity-50`} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* VS separator */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-white/20 flex items-center justify-center shadow-2xl">
                  <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">VS</span>
                </div>
              </div>
            </div>
          )}

          {slide.type === 'advanced-charging' && (
            <div className="space-y-8">
              <div className="text-center mb-10">
                <h2 className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                  {slide.title}
                </h2>
                <div className="h-1 w-32 mx-auto bg-gradient-to-r from-blue-500 to-pink-500 rounded-full" />
              </div>

              <div className="grid grid-cols-2 gap-10">
                {slide.chargingTypes?.map((type, index) => {
                  const isFast = type.color === 'blue';
                  const isReverse = type.color === 'pink';

                  return (
                    <div key={index} className="relative group">
                      {/* Glow effect */}
                      <div className={`absolute -inset-1 ${isFast ? 'bg-blue-500/30' : 'bg-pink-500/30'} rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />

                      {/* Card */}
                      <div className={`relative bg-slate-900/60 backdrop-blur-2xl rounded-3xl border ${isFast ? 'border-blue-500/40' : 'border-pink-500/40'} p-8 shadow-2xl h-full flex flex-col overflow-hidden`}>

                        {/* Background pattern */}
                        <div className={`absolute top-0 right-0 w-32 h-32 ${isFast ? 'bg-blue-500/5' : 'bg-pink-500/5'} rounded-full blur-3xl`} />

                        {/* Icon and title */}
                        <div className="relative flex items-center gap-5 mb-6">
                          <div className={`p-4 rounded-2xl ${isFast ? 'bg-blue-500/10 border-blue-500/30' : 'bg-pink-500/10 border-pink-500/30'} border-2 group-hover:scale-110 transition-transform duration-300`}>
                            <type.icon className={`w-10 h-10 ${isFast ? 'text-blue-400' : 'text-pink-400'}`} strokeWidth={2} />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-3xl font-bold text-white">{type.title}</h3>
                            <div className={`h-0.5 w-16 mt-2 ${isFast ? 'bg-blue-400' : 'bg-pink-400'} rounded-full`} />
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                          {type.desc}
                        </p>

                        {/* Specifications */}
                        <div className={`mt-auto space-y-3 p-6 rounded-2xl ${isFast ? 'bg-blue-500/5 border-blue-500/20' : 'bg-pink-500/5 border-pink-500/20'} border`}>
                          <h4 className={`text-sm font-semibold uppercase tracking-wider ${isFast ? 'text-blue-400' : 'text-pink-400'} mb-3`}>
                            Specifications
                          </h4>
                          {type.specs?.map((spec, idx) => (
                            <div key={idx} className="flex items-start gap-3">
                              <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${isFast ? 'bg-blue-400' : 'bg-pink-400'}`} />
                              <span className="text-slate-200 text-sm">{spec}</span>
                            </div>
                          ))}
                        </div>

                        {/* Number badge */}
                        <div className={`absolute top-4 right-4 w-10 h-10 rounded-full ${isFast ? 'bg-blue-500/20 border-blue-400/40' : 'bg-pink-500/20 border-pink-400/40'} border flex items-center justify-center`}>
                          <span className={`text-lg font-bold ${isFast ? 'text-blue-400' : 'text-pink-400'}`}>{index + 1}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {slide.type === 'applications' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 backdrop-blur-sm">
                  <Network className="w-8 h-8 text-cyan-400" strokeWidth={1.5} />
                </div>
                <h2 className="text-5xl font-bold text-white">{slide.title}</h2>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {slide.applications?.map((app, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-6 hover:bg-white/10 transition-colors group">
                    <div className="relative mb-4">
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
                      <ImageWithFallback
                        src={slide.images![index]}
                        alt={app.title}
                        className="relative w-full h-48 object-cover rounded-2xl border border-white/20"
                      />
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-cyan-500/10">
                        <app.icon className="w-6 h-6 text-cyan-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">{app.title}</h3>
                    </div>
                    <p className="text-slate-300">{app.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {slide.type === 'conclusion' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8 justify-center">
                <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 backdrop-blur-sm">
                  {slide.icon && <slide.icon className="w-8 h-8 text-cyan-400" strokeWidth={1.5} />}
                </div>
                <h2 className="text-5xl font-bold text-white">{slide.title}</h2>
              </div>

              <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-12 shadow-2xl max-w-4xl mx-auto">
                <ul className="space-y-6">
                  {slide.content?.map((item, index) => (
                    <li key={index} className="flex gap-4 text-xl text-slate-200 leading-relaxed">
                      <span className="text-cyan-400 mt-1 text-2xl">✓</span>
                      <span dangerouslySetInnerHTML={{ __html: formatText(item) }} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-center mt-12 space-y-4">
                <p className="text-2xl text-cyan-300 font-semibold">Thank You</p>
                <p className="text-xl text-cyan-200 font-medium">Done by Tasneem Khlifat & Remas Amro</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="bg-slate-900/50 backdrop-blur-md border-t border-white/10 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? 'w-8 bg-gradient-to-r from-cyan-400 to-purple-400'
                    : 'w-2 bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="text-center mt-3">
          <p className="text-sm text-slate-400">
            Slide {currentSlide + 1} of {slides.length}
          </p>
        </div>
      </div>
    </div>
  );
}
