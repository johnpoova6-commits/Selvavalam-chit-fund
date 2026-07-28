import React, { useState, useEffect } from 'react';
import {
  Lock,
  ExternalLink,
  MessageCircle,
  Scissors,
  Rocket,
  Calendar,
  Clock,
  MapPin,
  Globe,
  Phone,
  Mail,
  Check,
  BarChart2,
  Coins,
  BellRing,
  CreditCard,
  FileText,
  Bell,
  Home,
  User
} from 'lucide-react';
import './ComingSoon.css';
import logo from '../Asset/selvam.png';
import chiefGuestPhoto from '../Asset/Sengottaiyan-K.A.jpg';
import favicon from '../Asset/selvavalamfavicon.png';
import homepageScreenshot from '../Asset/homepage_screenshot.png';
import mobileApp from '../Asset/mobileapp.png';

const ComingSoon = ({ onBypass, onLaunch, onSimulateLaunch, launchDate }) => {

  const calculateTimeLeft = () => {
    const difference = +launchDate - +new Date();
    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalSeconds: 0
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        totalSeconds: Math.floor(difference / 1000)
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [launchTriggered, setLaunchTriggered] = useState(false);

  // Ribbon cutting stages: 'idle', 'showing_ribbon', 'cutting_animation', 'completed'
  const [ribbonStage, setRibbonStage] = useState('idle');

  // Stable memoized particle configuration to avoid re-generating random positions on clock ticks
  const particlesConfig = React.useMemo(() => {
    return [...Array(25)].map((_, i) => ({
      left: `${(i * 7.3) % 100}%`,
      top: `${(i * 11.9) % 100}%`,
      driftX: -200 + ((i * 37) % 400),
      driftY: -200 + ((i * 53) % 400),
      duration: 8 + (i % 6),
      delay: -(i * 0.6),
      fontSize: `${1 + (i % 3) * 0.3}rem`,
      emoji: ['🪙', '💰', '💵', '📈', '✨', '🍀'][i % 6]
    }));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const calculated = calculateTimeLeft();
      setTimeLeft(calculated);

      if (calculated.totalSeconds <= 0 && !launchTriggered && (ribbonStage === 'completed' || ribbonStage === 'idle')) {
        setLaunchTriggered(true);
        clearInterval(timer);

        setTimeout(() => {
          onLaunch();
        }, 1500);
      }
    }, 200);

    return () => clearInterval(timer);
  }, [launchDate, launchTriggered, ribbonStage, onLaunch]);

  const handleCutRibbon = () => {
    setRibbonStage('cutting_animation');

    // Play cutting animation, then enter the rocket blast transition stage
    setTimeout(() => {
      setRibbonStage('blasting_off');

      // Play blast off animation and welcome screen, then launch portal
      setTimeout(() => {
        setRibbonStage('completed');
        onLaunch();
      }, 13000);
    }, 1800);
  };

  const formatNumber = (num) => {
    return String(num).padStart(2, '0');
  };

  const getProgressMessage = (secs) => {
    if (secs > 8) return "Initializing secure server connection...";
    if (secs > 6) return "Authenticating government registered databases...";
    if (secs > 4) return "Syncing flexible chit plans & auctions...";
    if (secs > 2) return "Loading investor & member dashboard portals...";
    if (secs > 0) return "Performing final SSL audit & decryption...";
    return "Launch Complete! Redirecting to Homepage...";
  };

  // const isFinalCountdown = timeLeft.totalSeconds > 0 && timeLeft.totalSeconds <= 10;
  // const isBlastOff = timeLeft.totalSeconds <= 0 && l  // Ribbon cutting overlay screen
  if (ribbonStage === 'showing_ribbon' || ribbonStage === 'cutting_animation') {
    return (
      <div className="full-screen-ribbon-container corporate-launch-theme">
        {/* Corner Balloon Bouquets */}
        <div className="corner-balloons left-corner ballonleft">
          <svg viewBox="0 0 100 100" className="corner-balloons-svg">
            <defs>
              <radialGradient id="cGradRed" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="40%" stopColor="#ff3d00" />
                <stop offset="100%" stopColor="#b71c1c" />
              </radialGradient>
              <radialGradient id="cGradGold" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="40%" stopColor="#d4af37" />
                <stop offset="100%" stopColor="#9a7d0a" />
              </radialGradient>
              <radialGradient id="cGradGreen" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="40%" stopColor="#4caf50" />
                <stop offset="100%" stopColor="#1b5e20" />
              </radialGradient>
              <radialGradient id="cGradBlue" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="40%" stopColor="#29b6f6" />
                <stop offset="100%" stopColor="#0288d1" />
              </radialGradient>
              <radialGradient id="cGradPink" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="40%" stopColor="#ec407a" />
                <stop offset="100%" stopColor="#ad1457" />
              </radialGradient>
            </defs>

            {/* Strings */}
            <path d="M 30,35 Q 45,55 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 50,25 Q 50,55 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 70,35 Q 55,55 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 38,48 Q 47,60 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 62,48 Q 53,60 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />

            {/* Balloons */}
            <ellipse cx="30" cy="35" rx="14" ry="17" fill="url(#cGradRed)" />
            <polygon points="28,52 32,52 30,49" fill="#b71c1c" />

            <ellipse cx="70" cy="35" rx="14" ry="17" fill="url(#cGradBlue)" />
            <polygon points="68,52 72,52 70,49" fill="#0288d1" />

            <ellipse cx="38" cy="48" rx="13" ry="16" fill="url(#cGradPink)" />
            <polygon points="36,64 40,64 38,61" fill="#ad1457" />

            <ellipse cx="62" cy="48" rx="13" ry="16" fill="url(#cGradGreen)" />
            <polygon points="60,64 64,64 62,61" fill="#1b5e20" />

            <ellipse cx="50" cy="25" rx="16" ry="20" fill="url(#cGradGold)" />
            <polygon points="48,45 52,45 50,42" fill="#9a7d0a" />

            {/* Tied ribbon node */}
            <circle cx="50" cy="75" r="2.5" fill="#f59e0b" />
          </svg>
        </div>

        <div className="corner-balloons right-corner ballonbtm">
          <svg viewBox="0 0 100 100" className="corner-balloons-svg">
            {/* Reuses same gradients from left corner balloon bundle definitions */}
            <path d="M 30,35 Q 45,55 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 50,25 Q 50,55 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 70,35 Q 55,55 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 38,48 Q 47,60 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 62,48 Q 53,60 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />

            <ellipse cx="30" cy="35" rx="14" ry="17" fill="url(#cGradRed)" />
            <polygon points="28,52 32,52 30,49" fill="#b71c1c" />

            <ellipse cx="70" cy="35" rx="14" ry="17" fill="url(#cGradBlue)" />
            <polygon points="68,52 72,52 70,49" fill="#0288d1" />

            <ellipse cx="38" cy="48" rx="13" ry="16" fill="url(#cGradPink)" />
            <polygon points="36,64 40,64 38,61" fill="#ad1457" />

            <ellipse cx="62" cy="48" rx="13" ry="16" fill="url(#cGradGreen)" />
            <polygon points="60,64 64,64 62,61" fill="#1b5e20" />

            <ellipse cx="50" cy="25" rx="16" ry="20" fill="url(#cGradGold)" />
            <polygon points="48,45 52,45 50,42" fill="#9a7d0a" />

            <circle cx="50" cy="75" r="2.5" fill="#f59e0b" />
          </svg>
        </div>
        <div className="ribbon-glow-blob"></div>

        {/* 3D Animated Background Stage (Chit Fund Wealth Emojis) */}
        <div className="background-3d-stage">
          {particlesConfig.map((p, i) => (
            <div
              key={i}
              className="particle-3d"
              style={{
                left: p.left,
                top: p.top,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
                '--drift-x': `${p.driftX}px`,
                '--drift-y': `${p.driftY}px`,
                fontSize: p.fontSize
              }}
            >
              {p.emoji}
            </div>
          ))}
        </div>

        {/* Celebratory Flower & Coin Shower on cut */}
        {ribbonStage === 'cutting_animation' && (
          <div className="flower-shower-container">
            {[...Array(50)].map((_, i) => (
              <div key={i} className="flower-petal" style={{
                left: `${(i * 4) % 100}%`,
                animationDelay: `${(i * 0.08) % 1.5}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                fontSize: `${1.2 + Math.random() * 1.5}rem`
              }}>
                {['🌸', '✨', '🪙', '🍀', '💰'][i % 5]}
              </div>
            ))}
          </div>
        )}

        {/* Corporate Launching Screen Content */}
        <div className={`corporate-launch-content ${ribbonStage === 'cutting_animation' ? 'launch-cut-active' : ''}`}>

          {/* Top Header section */}
          <div className="corporate-launch-header">
            <div className="logo-with-slogan">
              <img src={favicon} alt="Selvavalam Logo" className="corp-logo-invitation" />
              <div className="corp-logo-text-group-invitation">
                <div className="corp-logo-title-single-line">SELVAVALAM CHITS PRIVATE LIMITED</div>
                <div className="corp-logo-slogan-en">TRUST ✦ TRANSPARENCY ✦ PROGRESS</div>
              </div>
            </div>
            <div className="launch-ceremony-banner">
              <div className="launch-eyebrow">WEBSITE & MOBILE APP</div>
              <h1 className="launch-main-title">Launch Ceremony</h1>
              <div className="launch-separator"></div>
            </div>
          </div>

          {/* Main Visuals: Laptop (Website) on left, Content in center, Phone (App) on right */}
          <div className="launch-three-col-layout">

            {/* Left Column: Website (Laptop Mockup) */}
            <div className="launch-col launch-left-col">
              <div className="laptop-device-mockup">
                <div className="laptop-bezel">
                  <div className="laptop-screen">
                    <img src={homepageScreenshot} alt="Homepage Screen" className="laptop-homepage-screenshot-img" />
                  </div>
                </div>
                <div className="laptop-base"></div>
              </div>
            </div>

            {/* Center Column: Invitation + Chief Guest Section + Event Info Card + Services list + LAUNCHING Box */}
            <div className="launch-col launch-center-col gap-50">
              {/* Invitation text & Chief Guest Section */}
              <div className="launch-invitation-section">
                <p className="invitation-intro">With immense pleasure, we cordially invite you to the Grand Launch of our Official Website & Mobile Application.
</p>
                <div className="chief-guest-highlight-container">
                  {/* Optional Photo Avatar inside Chief Guest card */}
                  <div className="chief-guest-circle-wrapper">
                    <img src={chiefGuestPhoto} alt="Hon'ble K.A. Sengottaiyan" className="chief-guest-circle-img" />
                    <div className="chief-guest-circle-gold-border"></div>
                  </div>
                  <div className="chief-guest-highlight-card">
                    <span className="chief-guest-script">Chief Guest</span>
                    <h2 className="chief-guest-name">Hon'ble Thiru K.A. Sengottaiyan</h2>
                    <p className="chief-guest-designation">Minister for Revenue & Disaster Management</p>
                    <p className="chief-guest-gov">Government of Tamil Nadu</p>
                  </div>
                </div>
              </div>
              <div className="event-info-container">

                {/* Event Info block - Horizontal Card */}
                <div className="details-card event-info-card-horizontal">
                  <div className="event-info-item">
                    <Calendar className="info-lucide-icon-compact" size={16} />
                    <span className="info-val-compact">12-Jul-2026</span>
                  </div>
                  <div className="event-info-separator">|</div>
                  <div className="event-info-item">
                    <Clock className="info-lucide-icon-compact" size={16} />
                    <span className="info-val-compact">8:30 AM</span>
                  </div>
                  <div className="event-info-separator">|</div>
                  <div className="event-info-item">
                    <MapPin className="info-lucide-icon-compact" size={16} />
                    <span className="info-val-compact">Bharathidasan Nagar, Gobi</span>
                  </div>
                </div>
                {/* Launching Box in Center Column */}
                <div className="launching-box-compact-center">
                  <div className="launching-header-compact">LAUNCHING</div>
                  <div className="launch-link-row-compact">
                    <Globe size={13} className="launch-icon-globe" />
                    <span>www.selvavalamchits.com</span>
                  </div>
                  <div className="launch-link-row-compact">
                    <span className="launch-app-icon-mini">📱</span>
                    <span>SelvaValam Chits Mobile App</span>
                  </div>
                </div>
              </div>





            </div>

            {/* Right Column: Mobile App (Phone Mockup) */}
            <div className="launch-col launch-right-col">
              <img src={mobileApp} className='mobile-app-image' />
            </div>

          </div>
{/* 
          <div className="launch-invitation-separator-text">
            <span>A NEW ERA OF TRUSTED DIGITAL CHIT SERVICES</span>
          </div> */}

          {/* Footer Dark-Green Info bar */}
          {/* Footer Dark-Green Info bar */}
          <div className="launch-footer-bar">
            <div className="footer-left-logo-group">
              <img src={logo} alt="Logo" className="footer-logo" />
            </div>
            <div className="footer-middle-slogan">
              <span>Your Trusted Partner for Savings & Prosperity</span>
            </div>
            <div className="footer-right-contacts">
              <div className="contact-row">
                <Phone size={13} className="contact-icon" />
                <span>+91 95855 85555</span>
              </div>
              <div className="contact-row-separator">|</div>
              <div className="contact-row">
                <Mail size={13} className="contact-icon" />
                <span>selvavalamchits@gmail.com</span>
              </div>
              <div className="contact-row-separator">|</div>
              <div className="contact-row">
                <Globe size={13} className="contact-icon" />
                <span>www.selvavalamchits.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* The Grand Ribbon Cutting visual */}
        <div className="grand-ribbon-stage">
          <div className={`ribbon-half left ${ribbonStage === 'cutting_animation' ? 'cut-left' : ''}`}>
            <div className="gold-trim top"></div>
            <div className="gold-trim bottom"></div>
          </div>

          {/* <div
            className={`ribbon-center-seal-wrapper ${ribbonStage === 'cutting_animation' ? 'bow-cut' : ''}`}
            onClick={handleCutRibbon}
          >
            <div className="gold-inaugural-seal animate-pulse-slow">
              <Scissors size={42} className={`seal-scissors-icon ${ribbonStage === 'cutting_animation' ? 'scissors-cutting' : ''}`} />
              <div className="seal-glow-ring"></div>
            </div>
            <div className="seal-instruction">Click to Cut & Launch</div>
          </div> */}

          <div
            className={`ribbon-center-seal-wrapper ${ribbonStage === "cutting_animation" ? "bow-cut" : ""
              }`}
            onClick={handleCutRibbon}
          >
            <div className="gold-inaugural-seal animate-pulse-slow">
              <Scissors
                size={42}
                className={`seal-scissors-icon ${ribbonStage === "cutting_animation" ? "scissors-cutting" : ""
                  }`}
              />
              <div className="seal-glow-ring"></div>
            </div>

            <button className="launch-btn">
              Click to Inaugurate
            </button>
          </div>
          <div className={`ribbon-half right ${ribbonStage === 'cutting_animation' ? 'cut-right' : ''}`}>
            <div className="gold-trim top"></div>
            <div className="gold-trim bottom"></div>
          </div>
        </div>

      </div>
    );
  }

  if (ribbonStage === 'blasting_off') {
    const fireworkBursts = [
      { top: '20%', left: '15%', color: '#ff3d00', delay: '0s' },
      { top: '35%', left: '80%', color: '#ffeb3b', delay: '0.6s' },
      { top: '15%', left: '45%', color: '#4caf50', delay: '1.2s' },
      { top: '40%', left: '30%', color: '#e91e63', delay: '1.8s' },
      { top: '25%', left: '70%', color: '#00bcd4', delay: '2.4s' },
      { top: '50%', left: '50%', color: '#9c27b0', delay: '3.0s' }
    ];

    return (
      <div className="full-screen-blast-container">
        {/* Celebratory Background Firecrackers / Fireworks */}
        <div className="fireworks-container">
          {fireworkBursts.map((b, idx) => (
            <div key={idx} className="firework-burst" style={{ top: b.top, left: b.left }}>
              {[...Array(12)].map((_, i) => {
                const angle = (i * 30 * Math.PI) / 180;
                const distance = 90;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                return (
                  <div
                    key={i}
                    className="firework-spark"
                    style={{
                      '--spark-x': `${x}px`,
                      '--spark-y': `${y}px`,
                      backgroundColor: b.color,
                      color: b.color,
                      animationDelay: b.delay
                    }}
                  />
                );
              })}
            </div>
          ))}
        </div>
        {/* Corner Balloon Bouquets */}
        <div className="corner-balloons left-corner">
          <svg viewBox="0 0 100 100" className="corner-balloons-svg">
            <defs>
              <radialGradient id="cGradRed" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="40%" stopColor="#ff3d00" />
                <stop offset="100%" stopColor="#b71c1c" />
              </radialGradient>
              <radialGradient id="cGradGold" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="40%" stopColor="#d4af37" />
                <stop offset="100%" stopColor="#9a7d0a" />
              </radialGradient>
              <radialGradient id="cGradGreen" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="40%" stopColor="#4caf50" />
                <stop offset="100%" stopColor="#1b5e20" />
              </radialGradient>
              <radialGradient id="cGradBlue" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="40%" stopColor="#29b6f6" />
                <stop offset="100%" stopColor="#0288d1" />
              </radialGradient>
              <radialGradient id="cGradPink" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="40%" stopColor="#ec407a" />
                <stop offset="100%" stopColor="#ad1457" />
              </radialGradient>
            </defs>

            {/* Strings */}
            <path d="M 30,35 Q 45,55 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 50,25 Q 50,55 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 70,35 Q 55,55 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 38,48 Q 47,60 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 62,48 Q 53,60 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />

            {/* Balloons */}
            <ellipse cx="30" cy="35" rx="14" ry="17" fill="url(#cGradRed)" />
            <polygon points="28,52 32,52 30,49" fill="#b71c1c" />

            <ellipse cx="70" cy="35" rx="14" ry="17" fill="url(#cGradBlue)" />
            <polygon points="68,52 72,52 70,49" fill="#0288d1" />

            <ellipse cx="38" cy="48" rx="13" ry="16" fill="url(#cGradPink)" />
            <polygon points="36,64 40,64 38,61" fill="#ad1457" />

            <ellipse cx="62" cy="48" rx="13" ry="16" fill="url(#cGradGreen)" />
            <polygon points="60,64 64,64 62,61" fill="#1b5e20" />

            <ellipse cx="50" cy="25" rx="16" ry="20" fill="url(#cGradGold)" />
            <polygon points="48,45 52,45 50,42" fill="#9a7d0a" />

            {/* Tied ribbon node */}
            <circle cx="50" cy="75" r="2.5" fill="#f59e0b" />
          </svg>
        </div>

        <div className="corner-balloons right-corner">
          <svg viewBox="0 0 100 100" className="corner-balloons-svg">
            {/* Reuses same gradients from left corner balloon bundle definitions */}
            <path d="M 30,35 Q 45,55 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 50,25 Q 50,55 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 70,35 Q 55,55 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 38,48 Q 47,60 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 62,48 Q 53,60 50,75" fill="none" stroke="#94a3b8" strokeWidth="1" />

            <ellipse cx="30" cy="35" rx="14" ry="17" fill="url(#cGradRed)" />
            <polygon points="28,52 32,52 30,49" fill="#b71c1c" />

            <ellipse cx="70" cy="35" rx="14" ry="17" fill="url(#cGradBlue)" />
            <polygon points="68,52 72,52 70,49" fill="#0288d1" />

            <ellipse cx="38" cy="48" rx="13" ry="16" fill="url(#cGradPink)" />
            <polygon points="36,64 40,64 38,61" fill="#ad1457" />

            <ellipse cx="62" cy="48" rx="13" ry="16" fill="url(#cGradGreen)" />
            <polygon points="60,64 64,64 62,61" fill="#1b5e20" />

            <ellipse cx="50" cy="25" rx="16" ry="20" fill="url(#cGradGold)" />
            <polygon points="48,45 52,45 50,42" fill="#9a7d0a" />

            <circle cx="50" cy="75" r="2.5" fill="#f59e0b" />
          </svg>
        </div>

        {/* Traditional Swaying Thoranam (Mango Leaves & Marigolds) */}
        <div className="thoranam-garland">
          {[...Array(24)].map((_, i) => (
            <div key={i} className="thoranam-item">
              {i % 2 === 0 ? (
                /* Mango Leaf */
                <svg viewBox="0 0 30 70" className="mango-leaf-svg">
                  <path d="M15 0 C19 15 22 30 24 45 C25 55 20 65 15 70 C10 65 5 55 6 45 C8 30 11 15 15 0 Z" fill="#1b5e20" />
                  <path d="M15 0 Q17 15 19 30" stroke="#124116" strokeWidth="1" fill="none" />
                  <path d="M15 0 Q13 15 11 30" stroke="#124116" strokeWidth="1" fill="none" />
                  <path d="M15 0 L15 68" stroke="#0e3010" strokeWidth="1.2" />
                  {/* Veins */}
                  <path d="M15 12 Q20 10 22 8" stroke="#0e3010" strokeWidth="0.6" fill="none" />
                  <path d="M15 12 Q10 10 8 8" stroke="#0e3010" strokeWidth="0.6" fill="none" />
                  <path d="M15 26 Q21 24 23 22" stroke="#0e3010" strokeWidth="0.6" fill="none" />
                  <path d="M15 26 Q9 24 7 22" stroke="#0e3010" strokeWidth="0.6" fill="none" />
                  <path d="M15 40 Q22 38 24 35" stroke="#0e3010" strokeWidth="0.6" fill="none" />
                  <path d="M15 40 Q8 38 6 35" stroke="#0e3010" strokeWidth="0.6" fill="none" />
                  <path d="M15 54 Q21 52 23 48" stroke="#0e3010" strokeWidth="0.6" fill="none" />
                  <path d="M15 54 Q9 52 7 48" stroke="#0e3010" strokeWidth="0.6" fill="none" />
                </svg>
              ) : (
                /* Marigold Flower */
                <svg viewBox="0 0 30 30" className="marigold-flower-svg">
                  <circle cx="15" cy="15" r="14" fill="#e65100" />
                  <circle cx="15" cy="15" r="11" fill="#f57c00" />
                  <circle cx="15" cy="15" r="8" fill="#ffb74d" />
                  <circle cx="15" cy="15" r="5" fill="#ffeb3b" />
                  <circle cx="15" cy="15" r="2.5" fill="#e65100" />
                </svg>
              )}
            </div>
          ))}
        </div>

        {/* Background glow and smooth falling flowers */}
        <div className="blast-glow-blob"></div>
        <div className="flower-shower-container smooth-shower">
          {[...Array(40)].map((_, i) => (
            <div key={i} className="flower-petal smooth-petal" style={{
              left: `${(i * 3.3) % 100}%`,
              animationDelay: `${(i * 0.12) % 2.5}s`,
              animationDuration: `${3 + Math.random() * 2.5}s`,
              fontSize: `${1.0 + Math.random() * 1.0}rem`
            }}>
              {['🌸', '✨', '🪙', '🍀', '💰'][i % 5]}
            </div>
          ))}
        </div>

        {/* Traditional Banana Trees (Vaazhai Maram) on Outer Margins */}
        <div className="banana-tree left-tree">
          <svg viewBox="0 0 120 240" className="banana-tree-svg">
            {/* Trunk */}
            <path d="M55 240 L58 100 Q60 60 55 50 L65 50 Q62 60 62 100 L65 240 Z" fill="#795548" />
            <path d="M57 240 L59 100 Q61 60 58 50 L62 50 Q60 60 60 100 L61 240 Z" fill="#8d6e63" />

            {/* Hanging Banana Flower & Bunch */}
            <g className="banana-bunch-group">
              <path d="M60 70 Q60 90 53 100" fill="none" stroke="#5d4037" strokeWidth="2" />
              <path d="M58 80 Q50 82 48 78" fill="none" stroke="#cddc39" strokeWidth="3" strokeLinecap="round" />
              <path d="M58 83 Q51 86 49 82" fill="none" stroke="#cddc39" strokeWidth="3" strokeLinecap="round" />
              <path d="M59 86 Q52 90 50 86" fill="none" stroke="#cddc39" strokeWidth="3" strokeLinecap="round" />

              <path d="M62 80 Q70 82 72 78" fill="none" stroke="#cddc39" strokeWidth="3" strokeLinecap="round" />
              <path d="M61 83 Q69 86 71 82" fill="none" stroke="#cddc39" strokeWidth="3" strokeLinecap="round" />
              <path d="M53 100 C50 108 51 118 53 122 C55 118 56 108 53 100 Z" fill="#880e4f" />
            </g>

            {/* Leaves */}
            <g className="banana-leaf leaf-top-left">
              <path d="M58 50 Q30 30 10 35 C20 48 35 55 58 52 Z" fill="#2e7d32" />
              <path d="M58 50 Q30 30 10 35" stroke="#1b5e20" strokeWidth="1.8" fill="none" />
            </g>
            <g className="banana-leaf leaf-top-right">
              <path d="M62 50 Q90 30 110 35 C100 48 85 55 62 52 Z" fill="#2e7d32" />
              <path d="M62 50 Q90 30 110 35" stroke="#1b5e20" strokeWidth="1.8" fill="none" />
            </g>

            <g className="banana-leaf leaf-mid-left">
              <path d="M58 70 Q20 55 5 70 C15 80 35 85 58 72 Z" fill="#388e3c" />
              <path d="M58 70 Q20 55 5 70" stroke="#1b5e20" strokeWidth="1.8" fill="none" />
            </g>
            <g className="banana-leaf leaf-mid-right">
              <path d="M62 70 Q100 55 115 70 C105 80 85 85 62 72 Z" fill="#388e3c" />
              <path d="M62 70 Q100 55 115 70" stroke="#1b5e20" strokeWidth="1.8" fill="none" />
            </g>

            <g className="banana-leaf leaf-low-left">
              <path d="M58 90 Q22 85 10 110 C20 120 40 115 58 92 Z" fill="#4caf50" />
              <path d="M58 90 Q22 85 10 110" stroke="#1b5e20" strokeWidth="1.4" fill="none" />
            </g>
            <g className="banana-leaf leaf-low-right">
              <path d="M62 90 Q98 85 110 110 C100 120 80 115 62 92 Z" fill="#4caf50" />
              <path d="M62 90 Q98 85 110 110" stroke="#1b5e20" strokeWidth="1.4" fill="none" />
            </g>
          </svg>
        </div>

        <div className="banana-tree right-tree">
          <svg viewBox="0 0 120 240" className="banana-tree-svg">
            <path d="M55 240 L58 100 Q60 60 55 50 L65 50 Q62 60 62 100 L65 240 Z" fill="#795548" />
            <path d="M57 240 L59 100 Q61 60 58 50 L62 50 Q60 60 60 100 L61 240 Z" fill="#8d6e63" />

            <g className="banana-bunch-group">
              <path d="M60 70 Q60 90 53 100" fill="none" stroke="#5d4037" strokeWidth="2" />
              <path d="M58 80 Q50 82 48 78" fill="none" stroke="#cddc39" strokeWidth="3" strokeLinecap="round" />
              <path d="M58 83 Q51 86 49 82" fill="none" stroke="#cddc39" strokeWidth="3" strokeLinecap="round" />
              <path d="M59 86 Q52 90 50 86" fill="none" stroke="#cddc39" strokeWidth="3" strokeLinecap="round" />

              <path d="M62 80 Q70 82 72 78" fill="none" stroke="#cddc39" strokeWidth="3" strokeLinecap="round" />
              <path d="M61 83 Q69 86 71 82" fill="none" stroke="#cddc39" strokeWidth="3" strokeLinecap="round" />
              <path d="M53 100 C50 108 51 118 53 122 C55 118 56 108 53 100 Z" fill="#880e4f" />
            </g>

            <g className="banana-leaf leaf-top-left">
              <path d="M58 50 Q30 30 10 35 C20 48 35 55 58 52 Z" fill="#2e7d32" />
              <path d="M58 50 Q30 30 10 35" stroke="#1b5e20" strokeWidth="1.8" fill="none" />
            </g>
            <g className="banana-leaf leaf-top-right">
              <path d="M62 50 Q90 30 110 35 C100 48 85 55 62 52 Z" fill="#2e7d32" />
              <path d="M62 50 Q90 30 110 35" stroke="#1b5e20" strokeWidth="1.8" fill="none" />
            </g>

            <g className="banana-leaf leaf-mid-left">
              <path d="M58 70 Q20 55 5 70 C15 80 35 85 58 72 Z" fill="#388e3c" />
              <path d="M58 70 Q20 55 5 70" stroke="#1b5e20" strokeWidth="1.8" fill="none" />
            </g>
            <g className="banana-leaf leaf-mid-right">
              <path d="M62 70 Q100 55 115 70 C105 80 85 85 62 72 Z" fill="#388e3c" />
              <path d="M62 70 Q100 55 115 70" stroke="#1b5e20" strokeWidth="1.8" fill="none" />
            </g>

            <g className="banana-leaf leaf-low-left">
              <path d="M58 90 Q22 85 10 110 C20 120 40 115 58 92 Z" fill="#4caf50" />
              <path d="M58 90 Q22 85 10 110" stroke="#1b5e20" strokeWidth="1.4" fill="none" />
            </g>
            <g className="banana-leaf leaf-low-right">
              <path d="M62 90 Q98 85 110 110 C100 120 80 115 62 92 Z" fill="#4caf50" />
              <path d="M62 90 Q98 85 110 110" stroke="#1b5e20" strokeWidth="1.4" fill="none" />
            </g>
          </svg>
        </div>

        {/* Traditional Kuthu Vilakku Lamps on Sides */}
        <div className="vilakku-lamp left-lamp">
          <svg viewBox="0 0 100 200" className="vilakku-svg">
            <defs>
              <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#aa7c11" />
                <stop offset="30%" stopColor="#f9e8a2" />
                <stop offset="50%" stopColor="#d4af37" />
                <stop offset="70%" stopColor="#f9e8a2" />
                <stop offset="100%" stopColor="#aa7c11" />
              </linearGradient>
              <linearGradient id="flameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#d32f2f" />
                <stop offset="50%" stopColor="#ff9100" />
                <stop offset="100%" stopColor="#ffeb3b" />
              </linearGradient>
              <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffeb3b" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#ff9100" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Flames */}
            <g className="vilakku-flame-group c-flame">
              <circle cx="50" cy="32" r="10" fill="url(#flameGlow)" className="vilakku-glow" />
              <path d="M50 18 C46 26 47 34 50 34 C53 34 54 26 50 18 Z" fill="url(#flameGrad)" className="vilakku-flame" />
            </g>
            <g className="vilakku-flame-group l-flame">
              <circle cx="34" cy="40" r="7" fill="url(#flameGlow)" className="vilakku-glow" />
              <path d="M34 30 C31 36 32 42 34 42 C36 42 37 36 34 30 Z" fill="url(#flameGrad)" className="vilakku-flame" />
            </g>
            <g className="vilakku-flame-group r-flame">
              <circle cx="66" cy="40" r="7" fill="url(#flameGlow)" className="vilakku-glow" />
              <path d="M66 30 C63 36 64 42 66 42 C68 42 69 36 66 30 Z" fill="url(#flameGrad)" className="vilakku-flame" />
            </g>

            {/* Brass Stand */}
            <path d="M47 8 C47 5 53 5 53 8 L50 12 Z" fill="url(#brassGrad)" />
            <ellipse cx="50" cy="42" rx="22" ry="7" fill="url(#brassGrad)" />
            <ellipse cx="50" cy="40" rx="19" ry="4" fill="#5d4037" /> {/* Oil bowl interior */}
            <path d="M48 42 L48 160 L52 160 L52 42 Z" fill="url(#brassGrad)" />
            <circle cx="50" cy="80" r="6" fill="url(#brassGrad)" />
            <circle cx="50" cy="120" r="7" fill="url(#brassGrad)" />
            <path d="M50 160 C35 160 30 170 30 185 L70 185 C70 170 65 160 50 160 Z" fill="url(#brassGrad)" />
            <rect x="22" y="185" width="56" height="8" rx="2" fill="url(#brassGrad)" />
          </svg>
        </div>

        <div className="vilakku-lamp right-lamp">
          <svg viewBox="0 0 100 200" className="vilakku-svg">
            {/* Reuses gradients from left lamp definitions */}

            {/* Flames */}
            <g className="vilakku-flame-group c-flame">
              <circle cx="50" cy="32" r="10" fill="url(#flameGlow)" className="vilakku-glow" />
              <path d="M50 18 C46 26 47 34 50 34 C53 34 54 26 50 18 Z" fill="url(#flameGrad)" className="vilakku-flame" />
            </g>
            <g className="vilakku-flame-group l-flame">
              <circle cx="34" cy="40" r="7" fill="url(#flameGlow)" className="vilakku-glow" />
              <path d="M34 30 C31 36 32 42 34 42 C36 42 37 36 34 30 Z" fill="url(#flameGrad)" className="vilakku-flame" />
            </g>
            <g className="vilakku-flame-group r-flame">
              <circle cx="66" cy="40" r="7" fill="url(#flameGlow)" className="vilakku-glow" />
              <path d="M66 30 C63 36 64 42 66 42 C68 42 69 36 66 30 Z" fill="url(#flameGrad)" className="vilakku-flame" />
            </g>

            {/* Brass Stand */}
            <path d="M47 8 C47 5 53 5 53 8 L50 12 Z" fill="url(#brassGrad)" />
            <ellipse cx="50" cy="42" rx="22" ry="7" fill="url(#brassGrad)" />
            <ellipse cx="50" cy="40" rx="19" ry="4" fill="#5d4037" />
            <path d="M48 42 L48 160 L52 160 L52 42 Z" fill="url(#brassGrad)" />
            <circle cx="50" cy="80" r="6" fill="url(#brassGrad)" />
            <circle cx="50" cy="120" r="7" fill="url(#brassGrad)" />
            <path d="M50 160 C35 160 30 170 30 185 L70 185 C70 170 65 160 50 160 Z" fill="url(#brassGrad)" />
            <rect x="22" y="185" width="56" height="8" rx="2" fill="url(#brassGrad)" />
          </svg>
        </div>

        {/* Corporate Welcome Panel */}
        <div className="corp-welcome-panel">

          <div className="corp-welcome-logo-wrapper">
            <img src={logo} alt="Selvavalam Logo" className="corp-welcome-logo" />
          </div>

          <div className="corp-welcome-title-group">
            <h1 className="corp-welcome-heading-ta">செல்வவளம் சிட்ஸ் பிரைவேட் லிமிடெட்</h1>
            <p className="corp-welcome-sub-ta">தங்களை அன்புடன் வரவேற்கிறது</p>

            <div className="corp-welcome-separator"></div>

            <h2 className="corp-welcome-heading-en">SELVAVALAM CHIT FUNDS PRIVATE LIMITED</h2>
            <p className="corp-welcome-sub-en">Warmly Welcomes You</p>
          </div>

          <p className="corp-welcome-status-msg">Launching digital portal, please wait...</p>
        </div>

        {/* The Rocket Launch Animation Visual */}
        <div className="rocket-launch-stage">
          <div className="rocket-flame-wrapper">
            <Rocket size={84} className="rocket-launch-icon" />
            <div className="rocket-fire-flame"></div>
            <div className="rocket-smoke-clouds">
              <div className="rocket-smoke-cloud s-1"></div>
              <div className="rocket-smoke-cloud s-2"></div>
              <div className="rocket-smoke-cloud s-3"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }



  return (
    <div className="coming-soon-container">
      {/* Background Animated Blobs */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blob blob-3"></div>

      {/* 3D Animated Background Stage (Chit Fund Wealth Emojis) */}
      <div className="background-3d-stage">
        {particlesConfig.map((p, i) => (
          <div
            key={i}
            className="particle-3d"
            style={{
              left: p.left,
              top: p.top,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              '--drift-x': `${p.driftX}px`,
              '--drift-y': `${p.driftY}px`,
              fontSize: p.fontSize
            }}
          >
            {p.emoji}
          </div>
        ))}
      </div>

      <div className="coming-soon-content">
        {/* Header */}
        <header className="coming-soon-header">
          <div className="logo-wrapper">
            <img src={logo} alt="Selvavalam Chit Funds Logo" className="coming-soon-logo" />
          </div>
          <span className="badge">LAUNCHING JULY 12, 2026 08:30 AM</span>
        </header>

        {/* Hero Section */}
        <main className="coming-soon-main">
          <h1 className="coming-soon-title">
            Empowering Your Savings <br />
            <span className="highlight-text">Securing Your Future</span>
          </h1>
          <p className="coming-soon-subtitle">
            We are preparing to launch our state-of-the-art digital chit fund platform.
            Experience secure, high-yield financial savings plans designed for you.
          </p>

          {/* Countdown Clock */}
          <div className="countdown-grid">
            <div className="countdown-box">
              <span className="countdown-number">{formatNumber(timeLeft.days)}</span>
              <span className="countdown-label">Days</span>
            </div>
            <div className="countdown-colon">:</div>
            <div className="countdown-box">
              <span className="countdown-number">{formatNumber(timeLeft.hours)}</span>
              <span className="countdown-label">Hours</span>
            </div>
            <div className="countdown-colon">:</div>
            <div className="countdown-box">
              <span className="countdown-number">{formatNumber(timeLeft.minutes)}</span>
              <span className="countdown-label">Minutes</span>
            </div>
            <div className="countdown-colon">:</div>
            <div className="countdown-box">
              <span className="countdown-number">{formatNumber(timeLeft.seconds)}</span>
              <span className="countdown-label">Seconds</span>
            </div>
          </div>

          {/* Chief Guest Ribbon Inauguration and Inquiry controls */}
          <div className="inauguration-wrapper">
            <button className="btn-inaugurate" onClick={() => setRibbonStage('showing_ribbon')} title="Start the Chief Guest ribbon-cutting ceremony">
              <Scissors size={18} className="scissors-pulse" />
              <span>Chief Guest Inauguration</span>
            </button>

            <div className="phone-badge-card">
              <MessageCircle size={20} className="phone-icon" />
              <span>
                whatsapp us:{" "}
                <a
                  href="https://wa.me/919629773376"
                  className="phone-number-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  919585585555
                </a>
              </span>
            </div>
          </div>
        </main>

        {/* Footer / Controls */}
        <footer className="coming-soon-footer">
          <p className="copyright">&copy; 2026 Selvavalam Chit Funds. All Rights Reserved.</p>
          <div className="admin-bypass-container">
            {/* <button className="btn-bypass" onClick={onBypass} title="Temporarily view the live website for testing purposes">
              <Lock size={12} />
              <span>Developer Preview Bypass</span>
              <ExternalLink size={12} />
            </button> */}

            {/* {onSimulateLaunch && (
              <button className="btn-bypass btn-simulate" onClick={() => setRibbonStage('showing_ribbon')} title="Trigger the full Chief Guest ribbon cutting inauguration sequence">
                <Scissors size={12} />
                <span>Simulate ribbon Cut</span>
              </button>
            )} */}
          </div>
        </footer>
      </div>
    </div>
  );
};

export default ComingSoon;
