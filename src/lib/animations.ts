import FadeInOut from "@/components/Animation/Basic/FadeInOut";
import SlideUp from "@/components/Animation/Basic/SlideUp";
import SlideDown from "@/components/Animation/Basic/SlideDown";
import SlideLeft from "@/components/Animation/Basic/SlideLeft";
import SlideRight from "@/components/Animation/Basic/SlideRight";
import Rotate from "@/components/Animation/Basic/Rotate";
import Bounce from "@/components/Animation/Basic/Bounce";
import ColorChange from "@/components/Animation/Basic/ColorChange";
import BorderRadius from "@/components/Animation/Basic/BorderRadius";
import ScaleBasic from "@/components/Animation/Basic/ScaleBasic";
import Opacity from "@/components/Animation/Basic/Opacity";
import SkewX from "@/components/Animation/Basic/SkewX";
import BlurEffect from "@/components/Animation/Basic/BlurEffect";
import CardFlip from "@/components/Animation/Basic/CardFlip";
import HoverScale from "@/components/Animation/Basic/HoverScale";
import Pulse from "@/components/Animation/Basic/Pulse";
import ZoomIn from "@/components/Animation/Intermediate/ZoomIn";
import Shake from "@/components/Animation/Intermediate/Shake";
import Wiggle from "@/components/Animation/Intermediate/Wiggle";
import HeartBeat from "@/components/Animation/Intermediate/HeartBeat";
import Swing from "@/components/Animation/Intermediate/Swing";
import FlipX from "@/components/Animation/Intermediate/FlipX";
import FlipY from "@/components/Animation/Intermediate/FlipY";
import RubberBand from "@/components/Animation/Intermediate/RubberBand";
import Jello from "@/components/Animation/Intermediate/Jello";
import Tada from "@/components/Animation/Intermediate/Tada";
import LoadingSpinner from "@/components/Animation/Intermediate/LoadingSpinner";
import MorphingBlob from "@/components/Animation/Intermediate/MorphingBlob";
import PageTransition from "@/components/Animation/Intermediate/PageTransition";
import GlowEffect from "@/components/Animation/Advanced/GlowEffect";
import WaveAnimation from "@/components/Animation/Advanced/WaveAnimation";
import MatrixRain from "@/components/Animation/Advanced/MatrixRain";
import ParticleEffect from "@/components/Animation/Advanced/ParticleEffect";
import Typewriter from "@/components/Animation/Advanced/Typewriter";
import Gradient from "@/components/Animation/Advanced/Gradient";
import Neon from "@/components/Animation/Advanced/Neon";
import FloatingElements from "@/components/Animation/Advanced/FloatingElements";
import Hologram from "@/components/Animation/Advanced/Hologram";

export const animations = [
  // Basic
  {
    id: 1,
    name: "Fade In/Out",
    description: "Simple opacity transition",
    level: "Basic",
    component: FadeInOut,
    code: `transition-opacity duration-500
opacity-100 / opacity-0`,
  },
  {
    id: 2,
    name: "Slide Up",
    description: "Element slides up from bottom",
    level: "Basic",
    component: SlideUp,
    code: `transition-transform duration-500
translate-y-0 / translate-y-8`,
  },
  {
    id: 3,
    name: "Slide Down",
    description: "Element slides down from top",
    level: "Basic",
    component: SlideDown,
    code: `transition-transform duration-500
translate-y-0 / -translate-y-8`,
  },
  {
    id: 4,
    name: "Slide Left",
    description: "Element slides in from right",
    level: "Basic",
    component: SlideLeft,
    code: `transition-transform duration-500
translate-x-0 / translate-x-8`,
  },
  {
    id: 5,
    name: "Slide Right",
    description: "Element slides in from left",
    level: "Basic",
    component: SlideRight,
    code: `transition-transform duration-500
translate-x-0 / -translate-x-8`,
  },
  {
    id: 6,
    name: "Rotate",
    description: "Simple rotation animation",
    level: "Basic",
    component: Rotate,
    code: `transition-transform duration-500
rotate-0 / rotate-45`,
  },
  {
    id: 7,
    name: "Bounce",
    description: "Bouncing up and down",
    level: "Basic",
    component: Bounce,
    code: `animate-bounce`,
  },
  {
    id: 8,
    name: "Color Change",
    description: "Smooth color transition",
    level: "Basic",
    component: ColorChange,
    code: `transition-colors duration-500
bg-red-500 / bg-blue-500`,
  },
  {
    id: 9,
    name: "Border Radius",
    description: "Shape morphing animation",
    level: "Basic",
    component: BorderRadius,
    code: `transition-all duration-500
rounded-full / rounded-lg`,
  },
  {
    id: 10,
    name: "Scale Basic",
    description: "Simple scale animation",
    level: "Basic",
    component: ScaleBasic,
    code: `transition-transform duration-500
scale-100 / scale-75`,
  },
  {
    id: 11,
    name: "Opacity",
    description: "Opacity fade effect",
    level: "Basic",
    component: Opacity,
    code: `transition-opacity duration-500
opacity-100 / opacity-30`,
  },
  {
    id: 12,
    name: "Skew X",
    description: "Horizontal skewing effect",
    level: "Basic",
    component: SkewX,
    code: `transition-transform duration-500
skew-x-0 / skew-x-12`,
  },
  {
    id: 13,
    name: "Blur Effect",
    description: "Blur and focus transition",
    level: "Basic",
    component: BlurEffect,
    code: `transition-all duration-500
blur-0 / blur-sm`,
  },
  // Intermediate
  {
    id: 14,
    name: "Card Flip",
    description: "3D card flip animation",
    level: "Intermediate",
    component: CardFlip,
    code: `transition-transform duration-700
transform-style-preserve-3d
rotate-y-180`,
  },
  {
    id: 15,
    name: "Hover Scale",
    description: "Scale animation on interaction",
    level: "Intermediate",
    component: HoverScale,
    code: `transition-transform duration-300
scale-110 / scale-100`,
  },
  {
    id: 16,
    name: "Pulse",
    description: "Pulsing opacity effect",
    level: "Intermediate",
    component: Pulse,
    code: `animate-pulse`,
  },
  {
    id: 17,
    name: "Zoom In",
    description: "Zoom in with opacity",
    level: "Intermediate",
    component: ZoomIn,
    code: `transition-all duration-500
scale-110 opacity-100 /
scale-75 opacity-60`,
  },
  {
    id: 18,
    name: "Shake",
    description: "Shaking animation effect",
    level: "Intermediate",
    component: Shake,
    code: `@keyframes shake
animation: shake 0.5s infinite`,
  },
  {
    id: 19,
    name: "Wiggle",
    description: "Gentle wiggling motion",
    level: "Intermediate",
    component: Wiggle,
    code: `transition-transform duration-200
rotate-3 / -rotate-3`,
  },
  {
    id: 20,
    name: "Heart Beat",
    description: "Heartbeat pulsing effect",
    level: "Intermediate",
    component: HeartBeat,
    code: `transition-transform duration-300
scale-110 / scale-95`,
  },
  {
    id: 21,
    name: "Swing",
    description: "Pendulum swing motion",
    level: "Intermediate",
    component: Swing,
    code: `transition-transform duration-1000
origin-top rotate-12 / -rotate-12`,
  },
  {
    id: 22,
    name: "Flip X",
    description: "Horizontal flip animation",
    level: "Intermediate",
    component: FlipX,
    code: `transition-transform duration-500
scale-x-100 / scale-x-0`,
  },
  {
    id: 23,
    name: "Flip Y",
    description: "Vertical flip animation",
    level: "Intermediate",
    component: FlipY,
    code: `transition-transform duration-500
scale-y-100 / scale-y-0`,
  },
  {
    id: 24,
    name: "Rubber Band",
    description: "Elastic rubber band effect",
    level: "Intermediate",
    component: RubberBand,
    code: `transition-transform duration-500
scale-x-110 scale-y-90 /
scale-x-100 scale-y-100`,
  },
  {
    id: 25,
    name: "Jello",
    description: "Jello wobble animation",
    level: "Intermediate",
    component: Jello,
    code: `transition-transform duration-600
skew-x-6 skew-y-3 scale-105 /
skew-x-0 skew-y-0 scale-100`,
  },
  {
    id: 26,
    name: "Tada",
    description: "Celebration tada effect",
    level: "Intermediate",
    component: Tada,
    code: `transition-transform duration-500
scale-110 rotate-3 /
scale-100 rotate-0`,
  },
  // Advanced
  {
    id: 27,
    name: "Loading Spinner",
    description: "Rotating loading indicator",
    level: "Advanced",
    component: LoadingSpinner,
    code: `animate-spin
border-4 border-gray-200
border-t-blue-500 rounded-full`,
  },
  {
    id: 28,
    name: "Morphing Blob",
    description: "Shape morphing animation",
    level: "Advanced",
    component: MorphingBlob,
    code: `transition-all duration-1000
rounded-full / rounded-lg
scale-100 / scale-110`,
  },
  {
    id: 29,
    name: "Page Transition",
    description: "Sliding page transition effect",
    level: "Advanced",
    component: PageTransition,
    code: `transition-transform duration-500
translate-x-0 / translate-x-full
-translate-x-full / translate-x-0`,
  },
  {
    id: 30,
    name: "Glow Effect",
    description: "Glowing shadow animation",
    level: "Advanced",
    component: GlowEffect,
    code: `transition-all duration-500
shadow-lg shadow-blue-500/50`,
  },
  {
    id: 31,
    name: "Wave Animation",
    description: "Liquid wave filling effect",
    level: "Advanced",
    component: WaveAnimation,
    code: `transition-transform duration-1000
clip-path polygon animation
translate-y-0 / translate-y-full`,
  },
  {
    id: 32,
    name: "Matrix Rain",
    description: "Digital rain effect",
    level: "Advanced",
    component: MatrixRain,
    code: `multiple elements
animation-delay staggered
animate-pulse with timing`,
  },
  {
    id: 33,
    name: "Particle Effect",
    description: "Floating particles animation",
    level: "Advanced",
    component: ParticleEffect,
    code: `multiple transitions
staggered timing
scale and opacity combined`,
  },
  {
    id: 34,
    name: "Typewriter",
    description: "Typing text animation",
    level: "Advanced",
    component: Typewriter,
    code: `JavaScript animation
setInterval for typing
character by character`,
  },
  {
    id: 35,
    name: "Gradient",
    description: "Animated gradient transition",
    level: "Advanced",
    component: Gradient,
    code: `transition-all duration-1000
bg-gradient-to-r animation
color stops changing`,
  },
  {
    id: 36,
    name: "Neon",
    description: "Neon glow border effect",
    level: "Advanced",
    component: Neon,
    code: `transition-all duration-500
border + shadow combination
backdrop effects`,
  },
  {
    id: 37,
    name: "Floating Elements",
    description: "Elements floating upward",
    level: "Advanced",
    component: FloatingElements,
    code: `multiple elements
different timing duration
staggered animations`,
  },
  {
    id: 38,
    name: "Hologram",
    description: "Holographic shimmer effect",
    level: "Advanced",
    component: Hologram,
    code: `backdrop-blur-sm
gradient sweep animation
transparency effects`,
  },
];
