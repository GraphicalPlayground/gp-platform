// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import React from 'react';

export interface AppIconProps {
  readonly className?: string;
  readonly size?: number;
}

function SvgBase({
  children,
  className,
  size = 16
}: {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly size?: number;
}) {
  return (
    <svg
      aria-hidden='true'
      className={className}
      fill='none'
      focusable='false'
      height={size}
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth={1.75}
      viewBox='0 0 24 24'
      width={size}
    >
      {children}
    </svg>
  );
}

export const DashboardIcon: React.FC<AppIconProps> = (props) => (
  <SvgBase {...props}>
    <rect height={7} rx={1.5} width={7} x={3} y={3} />
    <rect height={7} rx={1.5} width={7} x={14} y={3} />
    <rect height={7} rx={1.5} width={7} x={3} y={14} />
    <rect height={7} rx={1.5} width={7} x={14} y={14} />
  </SvgBase>
);

export const CatalogIcon: React.FC<AppIconProps> = (props) => (
  <SvgBase {...props}>
    <path d='M2 6a2 2 0 0 1 2-2h5a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4a2 2 0 0 1-2-2V6Z' />
    <path d='M22 6a2 2 0 0 0-2-2h-5a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h6a2 2 0 0 0 2-2V6Z' />
  </SvgBase>
);

export const AwardIcon: React.FC<AppIconProps> = (props) => (
  <SvgBase {...props}>
    <circle cx={12} cy={9} r={5.5} />
    <path d='m8.5 14-1.5 7 5-2.5 5 2.5-1.5-7' />
  </SvgBase>
);

export const UserIcon: React.FC<AppIconProps> = (props) => (
  <SvgBase {...props}>
    <circle cx={12} cy={8} r={4} />
    <path d='M4 20a8 8 0 0 1 16 0' />
  </SvgBase>
);

export const SettingsIcon: React.FC<AppIconProps> = (props) => (
  <SvgBase {...props}>
    <path d='M12 3v2m0 14v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M3 12h2m14 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41' />
    <circle cx={12} cy={12} r={4} />
  </SvgBase>
);

export const FolderIcon: React.FC<AppIconProps> = (props) => (
  <SvgBase {...props}>
    <path d='M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z' />
  </SvgBase>
);

export const FolderOpenIcon: React.FC<AppIconProps> = (props) => (
  <SvgBase {...props}>
    <path d='M5 19h14.4a1.6 1.6 0 0 0 1.54-1.16l1.7-6A1.4 1.4 0 0 0 21.3 10H8.6a1.6 1.6 0 0 0-1.54 1.16L5 19Zm0 0H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v2' />
  </SvgBase>
);

export const ChevronRightIcon: React.FC<AppIconProps> = (props) => (
  <SvgBase {...props}>
    <path d='m9 18 6-6-6-6' />
  </SvgBase>
);

export const SearchIcon: React.FC<AppIconProps> = (props) => (
  <SvgBase {...props}>
    <circle cx={11} cy={11} r={7} />
    <path d='m20 20-3.5-3.5' />
  </SvgBase>
);

export const PlayIcon: React.FC<AppIconProps> = (props) => (
  <SvgBase {...props}>
    <polygon fill='currentColor' points='6 4 20 12 6 20 6 4' stroke='none' />
  </SvgBase>
);

export const ClockIcon: React.FC<AppIconProps> = (props) => (
  <SvgBase {...props}>
    <circle cx={12} cy={12} r={9} />
    <path d='M12 7v5l3 2' />
  </SvgBase>
);

export const XIcon: React.FC<AppIconProps> = (props) => (
  <SvgBase {...props}>
    <path d='M18 6 6 18' />
    <path d='m6 6 12 12' />
  </SvgBase>
);

export const MenuIcon: React.FC<AppIconProps> = (props) => (
  <SvgBase {...props}>
    <path d='M4 7h16' />
    <path d='M4 12h16' />
    <path d='M4 17h16' />
  </SvgBase>
);
