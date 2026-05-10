import React from 'react';

export type AppType = 
  | 'browser' 
  | 'chrome'
  | 'google'
  | 'files' 
  | 'trash'
  | 'documents'
  | 'calculator' 
  | 'notes' 
  | 'music' 
  | 'games' 
  | 'roblox'
  | 'roblox_studio'
  | 'roblox_beta'
  | 'wps_office'
  | 'settings' 
  | 'terminal'
  | 'search'
  | 'booster'
  | 'app_store'
  | 'google_play'
  | 'console'
  | 'clock'
  | 'calendar'
  | 'youtube'
  | 'tiktok'
  | 'facebook'
  | 'twitch'
  | 'discord'
  | 'messenger'
  | 'instagram'
  | 'bigo_live'
  | 'library'
  | 'geometry_dash'
  | 'gcash'
  | 'maya';

export interface WindowState {
  id: string;
  type: AppType;
  title: string;
  isOpen: boolean;
  isMaximized: boolean;
  isMinimized: boolean;
  zIndex: number;
  position?: { x: number; y: number };
  size?: { width: number; height: number };
}

export interface AppConfig {
  id: AppType;
  name: string;
  icon: string; // Lucide icon name
  component: React.ComponentType<{ window: WindowState }>;
}
