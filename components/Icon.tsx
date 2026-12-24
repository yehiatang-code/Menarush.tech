type IconName =
  | 'code'
  | 'layers'
  | 'chart'
  | 'headset'
  | 'sparkles'
  | 'compass'
  | 'shield'
  | 'lock'
  | 'globe'
  | 'bolt'
  | 'arrow'
  | 'check'
  | 'clock'
  | 'video'
  | 'bot'
  | 'flow'

const paths: Record<IconName, string> = {
  code: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
  layers: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17l9 5 9-5',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  headset: 'M4 14v-2a8 8 0 0116 0v2M4 14h3v6H5a1 1 0 01-1-1v-5zm16 0h-3v6h2a1 1 0 001-1v-5z',
  sparkles: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z',
  compass: 'M12 22a10 10 0 100-20 10 10 0 000 20zM16 8l-2.4 6.2L8 16l2.4-6.2L16 8z',
  shield: 'M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3z',
  lock: 'M7 11V8a5 5 0 0110 0v3M5 11h14v9H5z',
  globe: 'M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20',
  bolt: 'M13 2L4 14h6l-1 8 9-12h-6l1-8z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  check: 'M5 12l5 5L20 7',
  clock: 'M12 22a10 10 0 100-20 10 10 0 000 20zM12 7v5l3 2',
  video: 'M15 10l6-3v10l-6-3v2a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h9a2 2 0 012 2v2z',
  bot: 'M12 3v3M8 6h8a3 3 0 013 3v6a4 4 0 01-4 4h-6a4 4 0 01-4-4V9a3 3 0 013-3zM9 12v1M15 12v1M9 17h6',
  flow: 'M5 6h5M14 6h5M5 12h14M5 18h5M14 18h5M10 6v12M14 6v12',
}

export default function Icon({
  name,
  className = 'h-5 w-5',
}: {
  name: IconName
  className?: string
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  )
}
