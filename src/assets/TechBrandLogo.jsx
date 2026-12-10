import React from 'react';
import { Code2 } from 'lucide-react';

export default function TechBrandLogo({ id, className = 'w-8 h-8' }) {
  switch (id) {
    case 'ruby':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path d="M48.5 8H18.2L6 21.8L32 56L58 21.8L48.5 8Z" fill="#CC342D" />
          <path d="M18.2 8L32 21.8L48.5 8H18.2Z" fill="#E4534B" />
          <path d="M6 21.8H58L32 56L6 21.8Z" fill="#A91D17" />
          <path d="M19.5 21.8H44.5L32 56L19.5 21.8Z" fill="#CC342D" />
          <path d="M18.2 8L19.5 21.8H6L18.2 8Z" fill="#F07169" />
          <path d="M48.5 8L58 21.8H44.5L48.5 8Z" fill="#B5221B" />
        </svg>
      );
    case 'rails':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#D30001" />
          <path d="M17 48C17 31 27 18 45 18H50V26H45C32 26 25 35 25 48H17Z" fill="#FFFFFF" />
          <rect x="13" y="38" width="5" height="3" rx="1" fill="#FCA5A5" />
          <rect x="17" y="28" width="5" height="3" rx="1" fill="#FCA5A5" />
          <rect x="26" y="19" width="4" height="4" rx="1" fill="#FCA5A5" />
          <rect x="37" y="14" width="4" height="4" rx="1" fill="#FCA5A5" />
          <rect x="28" y="42" width="4" height="3" rx="1" fill="#FCA5A5" />
          <rect x="31" y="33" width="4" height="3" rx="1" fill="#FCA5A5" />
          <rect x="39" y="28" width="4" height="3" rx="1" fill="#FCA5A5" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path d="M32 5L55 18.3V44.9L32 58.2L9 44.9V18.3L32 5Z" fill="#339933" />
          <path d="M32 5L55 18.3V44.9L32 58.2V5Z" fill="#3FA83F" fillOpacity="0.45" />
          <text
            x="32"
            y="38"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="18"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#3178C6" />
          <text
            x="36"
            y="47"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="24"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            TS
          </text>
        </svg>
      );
    case 'nestjs':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="14" fill="#E0234E" />
          <path
            d="M21 44V20L43 44V20"
            stroke="#FFFFFF"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="18" r="3" fill="#FDA4AF" />
        </svg>
      );
    case 'golang':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="12" width="56" height="40" rx="14" fill="#00ADD8" />
          <text
            x="32"
            y="39"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="22"
            fontWeight="900"
            fontStyle="italic"
            fontFamily="system-ui, sans-serif"
          >
            GO
          </text>
        </svg>
      );
    case 'react-vue':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="24" cy="32" r="3.5" fill="#61DAFB" />
          <ellipse cx="24" cy="32" rx="16" ry="6.5" stroke="#61DAFB" strokeWidth="2.3" />
          <ellipse
            cx="24"
            cy="32"
            rx="16"
            ry="6.5"
            transform="rotate(60 24 32)"
            stroke="#61DAFB"
            strokeWidth="2.3"
          />
          <ellipse
            cx="24"
            cy="32"
            rx="16"
            ry="6.5"
            transform="rotate(120 24 32)"
            stroke="#61DAFB"
            strokeWidth="2.3"
          />
          <path d="M37 20H57L47 38L37 20Z" fill="#42B883" />
          <path d="M41.5 20H52.5L47 30L41.5 20Z" fill="#35495E" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="8" width="52" height="48" rx="12" fill="#232F3E" />
          <text
            x="32"
            y="33"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            AWS
          </text>
          <path d="M16 40C25 46 39 46 48 40" stroke="#FF9900" strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M44 37L49 40L46 45"
            stroke="#FF9900"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'databases':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="24" cy="18" rx="14" ry="6" fill="#4169E1" />
          <path
            d="M10 18V32C10 35.3 16.3 38 24 38C31.7 38 38 35.3 38 32V18"
            fill="#4169E1"
            fillOpacity="0.85"
          />
          <path d="M10 32V45C10 48.3 16.3 51 24 51C31.7 51 38 48.3 38 45V32" fill="#3154B8" />
          <path
            d="M47 18C47 18 55 27 55 36C55 42.5 50.5 47 47 49C43.5 47 39 42.5 39 36C39 27 47 18 47 18Z"
            fill="#47A248"
          />
          <path d="M47 24V52" stroke="#A7F3D0" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'docker-k8s':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="10" width="52" height="44" rx="12" fill="#0F172A" stroke="#2496ED" strokeWidth="2" />
          <rect x="14" y="26" width="6" height="6" rx="1" fill="#2496ED" />
          <rect x="22" y="26" width="6" height="6" rx="1" fill="#2496ED" />
          <rect x="30" y="26" width="6" height="6" rx="1" fill="#2496ED" />
          <rect x="22" y="18" width="6" height="6" rx="1" fill="#38BDF8" />
          <rect x="30" y="18" width="6" height="6" rx="1" fill="#38BDF8" />
          <path d="M11 35H47C45 43 37 47 26 47C16 47 11 41 11 35Z" fill="#2496ED" />
          <circle cx="48" cy="22" r="5" stroke="#326CE5" strokeWidth="2.5" />
        </svg>
      );
    default:
      return <Code2 className={className} />;
  }
}
