import React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';

// Minimal QR-code-style icon drawn with SVG
export default function QrIcon({ size = 24, color = '#111827' }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Top-left finder */}
      <Rect x="2" y="2" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1.8" fill="none" />
      <Rect x="4.5" y="4.5" width="3" height="3" rx="0.5" fill={color} />
      {/* Top-right finder */}
      <Rect x="14" y="2" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1.8" fill="none" />
      <Rect x="16.5" y="4.5" width="3" height="3" rx="0.5" fill={color} />
      {/* Bottom-left finder */}
      <Rect x="2" y="14" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1.8" fill="none" />
      <Rect x="4.5" y="16.5" width="3" height="3" rx="0.5" fill={color} />
      {/* Data dots bottom-right */}
      <Rect x="14" y="14" width="3" height="3" rx="0.5" fill={color} />
      <Rect x="19" y="14" width="3" height="3" rx="0.5" fill={color} />
      <Rect x="14" y="19" width="3" height="3" rx="0.5" fill={color} />
      <Rect x="19" y="19" width="3" height="3" rx="0.5" fill={color} />
    </Svg>
  );
}
