import React from 'react';

// Stroke icons (24x24, 1.75 stroke) used to tell inventory types apart in panel headers.
const paths: Record<string, React.ReactNode> = {
  player: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
    </>
  ),
  shop: (
    <>
      <path d="M5 8h14l-1 13H6L5 8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  crafting: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z" />,
  vehicle: (
    <>
      <path d="M3 13l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 8l2 5v5H3v-5z" />
      <path d="M3 13h18" />
      <circle cx="7.5" cy="16" r="1" />
      <circle cx="16.5" cy="16" r="1" />
    </>
  ),
  drop: (
    <>
      <path d="M12 3v12" />
      <path d="M7 10l5 5 5-5" />
      <path d="M4 21h16" />
    </>
  ),
  evidence: <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" />,
  container: (
    <>
      <path d="M3 7l9-4 9 4-9 4-9-4z" />
      <path d="M3 7v10l9 4 9-4V7" />
      <path d="M12 11v10" />
    </>
  ),
};

const iconFor = (type: string) => {
  switch (type) {
    case 'player':
    case 'otherplayer':
      return paths.player;
    case 'shop':
      return paths.shop;
    case 'crafting':
      return paths.crafting;
    case 'trunk':
    case 'glovebox':
      return paths.vehicle;
    case 'drop':
    case 'newdrop':
      return paths.drop;
    case 'policeevidence':
      return paths.evidence;
    default:
      return paths.container;
  }
};

const InventoryTypeIcon: React.FC<{ type: string }> = ({ type }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    {iconFor(type)}
  </svg>
);

export default InventoryTypeIcon;
