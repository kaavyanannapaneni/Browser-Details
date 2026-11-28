import React from 'react'
import { themes } from '../themes'

import {
  AntDesignOutlined,
  AppstoreOutlined,
  CodeSandboxOutlined,
  DatabaseOutlined,
  EnvironmentOutlined,
  FundProjectionScreenOutlined,
  LaptopOutlined,
  SafetyOutlined,
  WifiOutlined,
  ChromeOutlined,
  DesktopOutlined,
  TranslationOutlined,
  GlobalOutlined,
  StopOutlined,
  MobileOutlined,
  RobotOutlined,
  CodeOutlined,
  ColumnWidthOutlined,
  CompressOutlined,
  BgColorsOutlined,
  FullscreenOutlined,
  RotateRightOutlined,
  DotChartOutlined,
  ClockCircleOutlined,
  FieldTimeOutlined,
} from '@ant-design/icons'

async function getBrowserName() {
  const userAgent = navigator.userAgent
  if (navigator.brave && (await navigator.brave.isBrave())) {
    return 'Brave Browser'
  }
  if (userAgent.includes('Firefox/')) return 'Firefox'
  if (userAgent.includes('Edg/')) return 'Edge'
  if (userAgent.includes('Chrome/')) return 'Google Chrome'
  if (userAgent.includes('ORP/') || userAgent.includes('Opera')) return 'Opera'
  if (userAgent.includes('MSIE/')) return 'Internet Explorer'
  if (userAgent.includes('Safari/')) return 'Safari'
  else return 'Unknown Browser'
}

function getOS() {
  const ua = navigator.userAgent

  if (/Windows NT/i.test(ua)) return 'Windows'
  if (/Android/i.test(ua)) return 'Android'
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS'
  if (/Mac OS X/i.test(ua)) return 'macOS'
  if (/Linux/i.test(ua)) return 'Linux'

  return 'Unknown'
}

function getTouchPoints() {
  if (navigator.maxTouchPoints > 1) {
    return 'Supports Touch Screen'
  } else {
    return 'Does not support touch screen'
  }
}

function isStorageEnabled(storage) {
  try {
    const key = `__storage__test`
    if (storage === 'local-storage') {
      window.localStorage.setItem(key, null)
      window.localStorage.removeItem(key)
      return 'true'
    } else if (storage === 'session-storage') {
      window.sessionStorage.setItem(key, null)
      window.sessionStorage.removeItem(key)
      return 'true'
    } else {
      return 'false'
    }
  } catch (e) {
    return 'false'
  }
}

async function storage() {
  const usage = await navigator.storage.estimate()
  return (usage.usage / (1024 * 1024)).toFixed(2) + 'MB'
}

function isIndexedDB() {
  if ('indexedDB' in window) {
    return 'true'
  } else {
    return 'false'
  }
}

async function getPermissionStatuses() {
  const permissions = [
    'geolocation',
    'notifications',
    'camera',
    'microphone',
    'clipboard-read',
    'clipboard-write',
    'persistent-storage',
    'midi',
    'background-sync',
    'accelerometer',
    'gyroscope',
    'magnetometer',
    'display-capture',
  ]

  const results = await Promise.all(
    permissions.map(async (name) => {
      try {
        const result = await navigator.permissions.query({ name })
        return [name, result.state]
      } catch {
        return [name, 'unsupported']
      }
    }),
  )

  return Object.fromEntries(results)
}
const permissions = await getPermissionStatuses()

function getWebGLInfo() {
  const canvas = document.createElement('canvas')

  const gl =
    canvas.getContext('webgl2') ||
    canvas.getContext('webgl') ||
    canvas.getContext('experimental-webgl')

  if (!gl) {
    return {
      supported: 'false',
    }
  }

  const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')

  const info = {
    supported: 'true',
    vendor: gl.getParameter(gl.VENDOR),
    renderer: gl.getParameter(gl.RENDERER),
    unmaskedVendor: debugInfo
      ? gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL)
      : 'Unavailable',
    unmaskedRenderer: debugInfo
      ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
      : 'Unavailable',
    webglVersion: gl.getParameter(gl.VERSION),
    shadingLanguageVersion: gl.getParameter(gl.SHADING_LANGUAGE_VERSION),
    maxTextureSize: gl.getParameter(gl.MAX_TEXTURE_SIZE),
  }

  return info
}

const webgl = getWebGLInfo()

async function getBrowserAPIAvailability() {
  return {
    serviceWorker: 'serviceWorker' in navigator ? 'true' : 'false',
    webRTC: !!(window.RTCPeerConnection || window.webkitRTCPeerConnection)
      ? 'true'
      : 'false',
    webSockets: 'WebSocket' in window ? 'true' : 'false',
    clipboardAPI: 'clipboard' in navigator ? 'true' : 'false',
  }
}
const browserAPI = await getBrowserAPIAvailability()

export const details = [
  {
    id: 'browser',
    title: 'Browser & Device',
    description: 'Information about your browser, OS and device.',
    route: 'details/browser',
    color: `${themes.color1}`,
    bgcolor: `${themes.bgColor1}`,
    icon: React.createElement(LaptopOutlined),
    signals: [
      {
        id: 'user-agent',
        label: 'User Agent',
        signalIcon: React.createElement(RobotOutlined),
        showInOverView: false,
        OverviewOrder: 10,
        detailOrder: 10,
        // exposureLevel: 'low',
        description: '',
        privacyImpact: '',
        value: navigator.userAgent,
      },
      {
        id: 'browser-name',
        label: 'Broswer',
        signalIcon: React.createElement(ChromeOutlined),
        showInOverView: true,
        OverviewOrder: 1,
        detailOrder: 1,
        exposureLevel: 'low',
        description: '',
        privacyImpact: '',
        value: getBrowserName(),
      },
      {
        id: 'operating-system',
        label: 'OS',
        signalIcon: React.createElement(DesktopOutlined),
        showInOverView: true,
        OverviewOrder: 2,
        detailOrder: 2,
        exposureLevel: 'medium',
        description: '',
        privacyImpact: '',
        value: getOS(),
      },
      {
        id: 'language',
        label: 'Language',
        signalIcon: React.createElement(TranslationOutlined),
        showInOverView: true,
        OverviewOrder: 3,
        detailOrder: 3,
        exposureLevel: 'low',
        description: '',
        privacyImpact: '',
        value: navigator.language || null,
      },
      {
        id: 'languages',
        label: 'Languages',
        signalIcon: React.createElement(GlobalOutlined),
        showInOverView: false,
        OverviewOrder: 3,
        detailOrder: 3,
        exposureLevel: 'low',
        description: '',
        privacyImpact: '',
        value: navigator.languages || null,
      },
      {
        id: 'cookies',
        label: 'Cookies',
        signalIcon: React.createElement(CodeOutlined),
        showInOverView: true,
        OverviewOrder: 4,
        detailOrder: 4,
        exposureLevel: 'Medium',
        description: '',
        privacyImpact: '',
        value: navigator.cookieEnabled ? 'Enabled' : 'Disabled' || null,
      },
      {
        id: 'Do-not-Track',
        label: 'Do Not Track',
        signalIcon: React.createElement(StopOutlined),
        showInOverView: false,
        OverviewOrder: 5,
        detailOrder: 5,
        exposureLevel: 'Medium',
        description: '',
        privacyImpact: '',
        value: navigator.doNotTrack ? 'Available' : 'Not Available' || null,
      },
      {
        id: 'globalPrivacyControl ',
        label: 'Global Privacy Control',
        signalIcon: React.createElement(SafetyOutlined),
        showInOverView: false,
        OverviewOrder: 6,
        detailOrder: 6,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: navigator.globalPrivacyControl ? 'True' : 'False' || null,
      },
      {
        id: 'platform ',
        label: 'Platform',
        signalIcon: React.createElement(AppstoreOutlined),
        showInOverView: false,
        OverviewOrder: 7,
        detailOrder: 7,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: navigator.platform ? navigator.platform : null,
      },
      {
        id: 'device-memory ',
        label: 'Device Memory',
        signalIcon: React.createElement(DatabaseOutlined),
        showInOverView: false,
        OverviewOrder: 8,
        detailOrder: 8,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${navigator.deviceMemory} GB` || null,
      },
      {
        id: 'touch-points',
        label: 'Touch Points',
        signalIcon: React.createElement(MobileOutlined),
        showInOverView: false,
        OverviewOrder: 9,
        detailOrder: 9,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: getTouchPoints(),
      },
    ],
  },
  {
    id: 'screen-display',
    title: 'Screen Display',
    color: `${themes.color2}`,
    bgcolor: `${themes.bgColor2}`,
    icon: React.createElement(FundProjectionScreenOutlined),
    description:
      'Information about your display and area available to websites.',
    route: '',
    signals: [
      {
        id: 'screen-resolution',
        label: 'Screen Resolution',
        showInOverView: true,
        signalIcon: React.createElement(DesktopOutlined),
        OverviewOrder: 1,
        detailOrder: 1,
        exposureLevel: 'medium',
        description: '',
        privacyImpact: '',
        value: `${window.screen.width} x ${window.screen.height}`,
      },
      {
        id: 'viewport-size',
        label: 'Viewport Size',
        signalIcon: React.createElement(ColumnWidthOutlined),
        showInOverView: true,
        OverviewOrder: 2,
        detailOrder: 2,
        exposureLevel: 'medium',
        description: '',
        privacyImpact: '',
        value: `${window.innerWidth} x ${window.innerHeight}`,
      },
      {
        id: 'device-pixel-ration',
        label: 'Pixel Ratio / DRP',
        signalIcon: React.createElement(CompressOutlined),
        showInOverView: true,
        OverviewOrder: 3,
        detailOrder: 3,
        exposureLevel: 'medium',
        description: '',
        privacyImpact: '',
        value: window.devicePixelRatio,
      },
      {
        id: 'color-depth',
        label: 'Color Depth',
        signalIcon: React.createElement(BgColorsOutlined),
        showInOverView: true,
        OverviewOrder: 4,
        detailOrder: 4,
        exposureLevel: 'low',
        description: '',
        privacyImpact: '',
        value: `${window.screen.colorDepth} - bit`,
      },
      {
        id: 'available-screen',
        label: 'Available Screen',
        signalIcon: React.createElement(FullscreenOutlined),
        showInOverView: false,
        OverviewOrder: 5,
        detailOrder: 5,
        exposureLevel: 'medium',
        description: '',
        privacyImpact: '',
        value: `${window.screen.availWidth} x ${window.screen.availHeight}`,
      },
      {
        id: 'orientation',
        label: 'Orientation',
        signalIcon: React.createElement(RotateRightOutlined),
        showInOverView: false,
        OverviewOrder: 5,
        detailOrder: 5,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${screen.orientation.angle}` == 0 ? 'Landscape' : 'Potrait',
      },
      {
        id: 'pixel-depth',
        label: 'Pixel Depth',
        signalIcon: React.createElement(DotChartOutlined),
        showInOverView: false,
        OverviewOrder: 5,
        detailOrder: 5,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${window.screen.pixelDepth} - bit`,
      },
    ],
  },
  {
    id: 'location-time',
    title: 'Location & Time',
    color: `${themes.color3}`,
    bgcolor: `${themes.bgColor3}`,
    icon: React.createElement(EnvironmentOutlined),
    description: 'Time zone, locale and location related information.',
    route: '',
    signals: [
      {
        id: 'time-zone',
        label: 'Time Zone',
        signalIcon: React.createElement(GlobalOutlined),
        showInOverView: true,
        OverviewOrder: 1,
        detailOrder: 1,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${Intl.DateTimeFormat().resolvedOptions().timeZone}`,
      },
      {
        id: 'locale',
        label: 'Locale',
        signalIcon: React.createElement(EnvironmentOutlined),
        showInOverView: true,
        OverviewOrder: 2,
        detailOrder: 2,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${navigator.languages[0]}`,
      },

      {
        id: 'local-time',
        label: 'Local-Time',
        signalIcon: React.createElement(ClockCircleOutlined),
        showInOverView: true,
        OverviewOrder: 3,
        detailOrder: 3,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${new Date().toLocaleString()}`,
      },
      {
        id: 'utc-time',
        label: 'UTC Time',
        signalIcon: React.createElement(FieldTimeOutlined),
        showInOverView: true,
        OverviewOrder: 4,
        detailOrder: 4,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${new Date().toUTCString()}`,
      },
      {
        id: 'language',
        label: 'Language',
        signalIcon: React.createElement(TranslationOutlined),
        showInOverView: false,
        OverviewOrder: 5,
        detailOrder: 5,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${navigator.language}`,
      },
      {
        id: 'languages',
        label: 'Languages',
        signalIcon: React.createElement(GlobalOutlined),
        showInOverView: false,
        OverviewOrder: 6,
        detailOrder: 6,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${navigator.languages}`,
      },
    ],
  },
  {
    id: 'network',
    title: 'Network',
    color: `${themes.color4}`,
    bgcolor: `${themes.bgColor4}`,
    icon: React.createElement(WifiOutlined),
    description: 'Information about your network connection and performance.',
    route: '',
    signals: [
      {
        id: 'connection-type',
        label: 'Connection Type',
        showInOverView: true,
        OverviewOrder: 1,
        detailOrder: 1,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${navigator.connection?.type}`,
      },
      {
        id: 'effective-connection-type',
        label: 'Effective Connection Type',
        showInOverView: true,
        OverviewOrder: 2,
        detailOrder: 2,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${navigator.connection?.effectiveType}`,
      },
      {
        id: 'estimated-downlink',
        label: 'Estimated Downlink',
        showInOverView: true,
        OverviewOrder: 3,
        detailOrder: 3,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${navigator.connection?.downlink}`,
      },
      {
        id: 'round-trip-time',
        label: 'Round Trip Time (RTT)',
        showInOverView: true,
        OverviewOrder: 4,
        detailOrder: 4,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${navigator.connection?.rtt}`,
      },
      {
        id: 'estimated-rtt',
        label: 'Estimated RTT',
        showInOverView: false,
        OverviewOrder: 5,
        detailOrder: 5,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: ``,
      },
      {
        id: 'data-saver',
        label: 'Data Saver',
        showInOverView: false,
        OverviewOrder: 6,
        detailOrder: 6,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `${navigator.connection?.saveData}`,
      },
      {
        id: 'ip-address',
        label: 'IP Address',
        showInOverView: false,
        OverviewOrder: 7,
        detailOrder: 7,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: `Not available in browser`,
      },
    ],
  },
  {
    id: 'storage-cookies',
    title: 'Storage and Cookies',
    color: `${themes.color3}`,
    bgcolor: `${themes.bgColor3}`,
    icon: React.createElement(DatabaseOutlined),
    description: 'Check what storage your browser supports and it usage',
    route: '',
    signals: [
      {
        id: 'local-storage',
        label: 'Local Storage',
        showInOverView: true,
        OverviewOrder: 1,
        detailOrder: 1,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: isStorageEnabled('local-storage'),
      },
      {
        id: 'session-storage',
        label: 'Session Storage',
        showInOverView: true,
        OverviewOrder: 2,
        detailOrder: 2,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: isStorageEnabled('session-storage'),
      },
      {
        id: 'indexed-DB',
        label: 'Indexed DB',
        showInOverView: true,
        OverviewOrder: 3,
        detailOrder: 3,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: isIndexedDB(),
      },
      {
        id: 'storage-used',
        label: 'Storage Used',
        showInOverView: true,
        OverviewOrder: 4,
        detailOrder: 4,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: storage(),
      },
    ],
  },
  {
    id: 'permissions',
    title: 'Permissions',
    color: `${themes.color1}`,
    bgcolor: `${themes.bgColor1}`,
    icon: React.createElement(SafetyOutlined),
    description: 'Review the permission status for various browser feature.',
    route: '',
    signals: [
      {
        id: 'geolocation',
        label: 'Geolocation',
        showInOverView: true,
        OverviewOrder: 1,
        detailOrder: 1,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: permissions.geolocation,
      },
      {
        id: 'camera',
        label: 'Camera',
        showInOverView: true,
        OverviewOrder: 2,
        detailOrder: 2,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: permissions.camera,
      },
      {
        id: 'microphone',
        label: 'Microphone',
        showInOverView: true,
        OverviewOrder: 3,
        detailOrder: 3,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: permissions.microphone,
      },
      {
        id: 'notification',
        label: 'Notification',
        showInOverView: true,
        OverviewOrder: 4,
        detailOrder: 4,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: permissions.notifications,
      },
      {
        id: 'clipboard-read',
        label: 'Clipboard Read',
        showInOverView: false,
        OverviewOrder: 5,
        detailOrder: 5,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: permissions['clipboard-read'],
      },
      {
        id: 'clipboard-write',
        label: 'Clipboard Write',
        showInOverView: false,
        OverviewOrder: 5,
        detailOrder: 5,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: permissions['clipboard-write'],
      },
      {
        id: 'photos-media',
        label: 'Photos Media',
        showInOverView: false,
        OverviewOrder: 6,
        detailOrder: 6,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: permissions['display-capture'],
      },
    ],
  },
  {
    id: 'graphics',
    title: 'Graphics (WebGL)',
    color: `${themes.color4}`,
    bgcolor: `${themes.bgColor4}`,
    icon: React.createElement(CodeSandboxOutlined),
    description: 'Graphics capabilities and information about your GPU/driver',
    route: '',
    signals: [
      {
        id: 'webgl-supported',
        label: 'WebGL Supported',
        showInOverView: true,
        OverviewOrder: 1,
        detailOrder: 1,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: webgl.supported,
      },
      {
        id: 'vendor',
        label: 'Vendor',
        showInOverView: true,
        OverviewOrder: 2,
        detailOrder: 2,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: webgl.vendor,
      },
      {
        id: 'renderer',
        label: 'Renderer',
        showInOverView: true,
        OverviewOrder: 3,
        detailOrder: 3,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: webgl.renderer,
      },
      {
        id: 'unmasked-vendor',
        label: 'Unmasked Vendor',
        showInOverView: true,
        OverviewOrder: 4,
        detailOrder: 4,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: webgl.unmaskedVendor,
      },
      {
        id: 'unmasked-renderer',
        label: 'Unmasked Renderer',
        showInOverView: false,
        OverviewOrder: 5,
        detailOrder: 5,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: webgl.unmaskedRenderer,
      },
      {
        id: 'webgl-version',
        label: 'WebGL Version',
        showInOverView: false,
        OverviewOrder: 6,
        detailOrder: 6,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: webgl.webglVersion,
      },
      {
        id: 'shading-language-version',
        label: 'Shading Language Version',
        showInOverView: false,
        OverviewOrder: 7,
        detailOrder: 7,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: webgl.shadingLanguageVersion,
      },
      {
        id: 'max-texture-size',
        label: 'Max Texture Size',
        showInOverView: false,
        OverviewOrder: 8,
        detailOrder: 8,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: webgl.maxTextureSize,
      },
    ],
  },
  {
    id: 'features',
    title: 'Features',
    color: `${themes.color2}`,
    bgcolor: `${themes.bgColor2}`,
    icon: React.createElement(AppstoreOutlined),
    description: 'Check availability of modern web platform features',
    route: '',
    signals: [
      {
        id: 'service-worker',
        label: 'Service Worker',
        showInOverView: true,
        OverviewOrder: 1,
        detailOrder: 1,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: browserAPI.serviceWorker,
      },
      {
        id: 'webRTC',
        label: 'WebRTC',
        showInOverView: true,
        OverviewOrder: 2,
        detailOrder: 2,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: browserAPI.webRTC,
      },
      {
        id: 'websockets',
        label: 'Web Sockets',
        showInOverView: true,
        OverviewOrder: 3,
        detailOrder: 3,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: browserAPI.webSockets,
      },
      {
        id: 'clipboard-api',
        label: 'Clipboard API',
        showInOverView: true,
        OverviewOrder: 4,
        detailOrder: 4,
        exposureLevel: '',
        description: '',
        privacyImpact: '',
        value: browserAPI.clipboardAPI,
      },
    ],
  },
]
