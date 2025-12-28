
import React, { useEffect } from 'react';
import { SITE_CONFIG } from '../config';

interface AdPlaceholderProps {
  slot?: string;
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
  className?: string;
  style?: React.CSSProperties;
}

const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ slot, format = 'auto', className = "", style }) => {
  const isEnabled = !!SITE_CONFIG.adSenseClientId;

  useEffect(() => {
    if (isEnabled) {
      try {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.error("AdSense error:", e);
      }
    }
  }, [isEnabled, slot]);

  // Inject AdSense script globally if enabled and not already present
  useEffect(() => {
    if (isEnabled && !document.getElementById('adsense-script')) {
      const script = document.createElement('script');
      script.id = 'adsense-script';
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE_CONFIG.adSenseClientId}`;
      script.async = true;
      script.crossOrigin = "anonymous";
      document.head.appendChild(script);
    }
  }, [isEnabled]);

  if (!isEnabled) {
    // Professional placeholder for Development/Preview
    return (
      <div className={`my-8 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center p-8 transition-all hover:border-blue-200 hover:bg-blue-50/30 min-h-[150px] ${className}`} style={style}>
        <div className="bg-white p-3 rounded-full shadow-sm mb-3">
          <i className="fas fa-rectangle-ad text-blue-500 text-2xl"></i>
        </div>
        <p className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] mb-1">AdSense Ready</p>
        <p className="text-xs text-gray-400 text-center max-w-[200px]">
          Slot: <span className="font-mono text-gray-500">{slot || 'Auto'}</span><br/>
          Update <code className="bg-gray-100 px-1 rounded">config.ts</code> to activate.
        </p>
      </div>
    );
  }

  return (
    <div className={`my-8 overflow-hidden flex justify-center ${className}`} style={style}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', minWidth: '250px', ...style }}
        data-ad-client={SITE_CONFIG.adSenseClientId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
};

export default AdPlaceholder;
