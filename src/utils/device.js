// utils/deviceAndLocation.ts
import { supabase } from './superbase';

export async function getDeviceAndLocation() {
  // 🚫 Gatsby SSR guard
  if (typeof window === 'undefined') {
    return null;
  }

  // 1️⃣ Device details
  const device = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    screen: {
      width: window.screen.width,
      height: window.screen.height,
      pixelRatio: window.devicePixelRatio,
    },
    hardware: {
      cores: navigator.hardwareConcurrency,
      memoryGB: navigator.deviceMemory,
      touch: 'ontouchstart' in window || navigator.maxTouchPoints > 0,
    },
  };

  // 2️⃣ Location (IP-based)
  let location = {};
  try {
    const res = await fetch('https://ipinfo.io/json');
    const data = await res.json();

    const [lat, lon] = data.loc?.split(',') || [];

    location = {
      ip: data.ip,
      city: data.city,
      region: data.region,
      country: data.country,
      latitude: lat ? Number(lat) : undefined,
      longitude: lon ? Number(lon) : undefined,
    };
  } catch {
    location = {};
  }

  return {
    device,
    location,
  };
}


export async function sendDeviceDetails(data) {
  const { error } = await supabase
    .from('locations')
    .insert([
      {
        device: data.device,
        location: data.location,
      },
    ]);

  if (error) {
    console.error('Supabase error:', error);
  }
}
