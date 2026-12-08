import type { IconName } from '../components/icons/types';

export const featureIcons: Record<string, IconName> = {
  'Soft aim settings': 'featureAimbot',
  'Player ESP': 'featureEsp',
  'Site awareness': 'featureRadar',
  'Squad timing': 'featureEsp',
  'Close-range ESP': 'featureEsp',
  'Recoil & overlay': 'toolkitWeapons',
  'Cloud DMA notice': 'compareCloudBackup',
  'Windows compatibility': 'reqSettings',
  'Loot radar': 'lootEsp',
  'Loadout menu': 'featureUtilitySuite',
  'Enemy ESP': 'featureEsp',
  'Loot ESP': 'lootEsp',
  'Soft aim': 'featureAimbot',
  Radar: 'featureRadar',
  'Recoil & spread': 'toolkitWeapons',
  Compatibility: 'reqSettings',
  'Overlay options': 'streamProof',
  Configuration: 'toolkitProfiles',
  Scripts: 'stepCrosshair',
  '[Label] map': 'featureEsp',
  '[Label] map 2': 'featureRadar',
  'Auto Combo': 'featureAimbot',
  '[Label] utility': 'featureUtilitySuite',
  '[Label] bot': 'compareAutoFarm',
  'Stream Proof': 'streamProof',
  '[Label] zoom': 'compareZoomHack',
  'Cloud Config & Updates': 'compareCloudBackup',
};

export const whyUsIcons: IconName[] = ['whyShield', 'whyUsers', 'whyMonitor', 'whyHeadphones'];

export const setupStepIcons: IconName[] = ['acqPackage', 'acqSettings', 'acqCheck'];

export const toolkitIcons: Record<string, IconName> = {
  Combat: 'toolkitCombat',
  Vision: 'toolkitVision',
  Radar: 'toolkitRadar',
  Weapons: 'toolkitWeapons',
  Movement: 'toolkitMovement',
  Profiles: 'toolkitProfiles',
};

export const workflowIcons: IconName[] = [
  'workflowAlert',
  'workflowPackage',
  'workflowSettings',
  'workflowCheck',
];

export const fieldNoteIcons: IconName[] = ['fieldCalendar', 'fieldShield', 'fieldHeadphones'];

export const blogTagIcons: Record<string, IconName> = {
  Guides: 'navBlog',
  Setup: 'settings',
  Features: 'layers',
  Updates: 'refresh',
  Troubleshooting: 'alert',
};

export const heroStatusPills: { icon: IconName; label: string }[] = [
  { icon: 'espActive', label: 'Player ESP' },
  { icon: 'radarOnline', label: 'Gadget ESP' },
  { icon: 'seasonBuild', label: 'Corner box' },
  { icon: 'skeletonEsp', label: 'Skeleton' },
  { icon: 'softAim', label: 'Aimbot' },
  { icon: 'noRecoil', label: 'Recoil layers' },
  { icon: 'streamProof', label: 'Windows 10' },
  { icon: 'lootEsp', label: 'Windows 11' },
  { icon: 'skeletonEsp', label: 'Hyper-V' },
  { icon: 'uavRadar', label: 'HVCI' },
  { icon: 'areaMap', label: 'Core Isolation' },
  { icon: 'support247', label: 'TPM' },
  { icon: 'instantDelivery', label: 'Secure Boot' },
  { icon: 'rankedSafe', label: '31 days' },
  { icon: 'triggerBot', label: 'Lifetime' },
  { icon: 'boneSelect', label: '$35' },
  { icon: 'liveStatus', label: '$150' },
  { icon: 'autoUpdates', label: '$50' },
];

export const heroStatIcons: IconName[] = [
  'heroStatStream',
  'heroStatClock',
  'heroStatUsers',
  'heroStatHeadphones',
];

export const cheatTierIcons: Record<string, IconName> = {
  Lite: 'tierLite',
  Pro: 'tierPro',
  Elite: 'tierElite',
};

export const productCategoryIcons: Record<string, IconName> = {
  'Core product': 'coreProduct',
  'External suite': 'externalSuite',
  'DMA hardware': 'dmaHardware',
  'System utility': 'systemUtility',
  'Account recovery': 'accountRecovery',
  Cosmetic: 'cosmetic',
};

export const acquisitionStepIcons: IconName[] = ['acqPackage', 'acqSettings', 'acqZap', 'acqCheck'];

/** After-purchase timeline on product detail — one distinct icon per step */
export const productAcquisitionStepIcons: IconName[] = [
  'liveStatus',
  'acqPackage',
  'headphones',
  'acqCheck',
];

/** Product detail requirement tiles — prefer compat-style icons where mapped */
export const productRequirementIcons: Partial<Record<IconName, IconName>> = {
  reqWindows: 'compatWindows',
  reqSteam: 'compatSteam',
  reqSettings: 'compatPackage',
  reqWifi: 'compatWifi',
  reqCpu: 'compatMonitor',
  reqRestorePoint: 'compatRefresh',
  reqShieldGuide: 'compatShield',
  reqMailOrder: 'mail',
  reqShieldAccount: 'compatShield',
  reqWifiPortal: 'compatWifi',
};

export function requirementDisplayIcon(icon: IconName): IconName {
  return productRequirementIcons[icon] ?? icon;
}

export const compatibilityIcons: IconName[] = [
  'compatWindows',
  'compatPackage',
  'compatSteam',
  'compatMonitor',
  'compatRefresh',
  'compatWifi',
  'compatDiscord',
  'compatShield',
];
