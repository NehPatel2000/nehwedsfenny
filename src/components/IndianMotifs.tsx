import React, { SVGProps } from 'react';

type MotifProps = SVGProps<SVGSVGElement>;

export const LotusMotif: React.FC<MotifProps> = (props) => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
    <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      <path d="M32 43c-8-7-10-15 0-27 10 12 8 20 0 27Z" />
      <path d="M30 43C17 42 11 35 10 24c12 1 19 6 22 17" />
      <path d="M34 43c13-1 19-8 20-19-12 1-19 6-22 17" />
      <path d="M19 48c7-5 19-5 26 0M14 53c10-4 26-4 36 0M32 43v11" />
      <path d="M13 46c-5-1-8-4-10-8 7 0 12 2 15 6M51 46c5-1 8-4 10-8-7 0-12 2-15 6" />
    </g>
  </svg>
);

export const PeacockMotif: React.FC<MotifProps> = (props) => (
  <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" {...props}>
    <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      <path d="M37 54C47 46 51 35 51 23c0-6 4-10 9-10s8 4 8 8c0 3-2 5-5 6" />
      <path d="M50 24c-7-3-10-10-9-17 7 2 11 6 12 12M53 22c0-7 3-12 9-16 3 7 2 13-2 18" />
      <path d="M34 52c-9-13-17-25-27-31 1 15 8 28 21 38M38 49C33 33 29 19 22 9c-5 14-4 28 3 42M43 48c0-17 1-31 6-43 7 12 9 26 5 41M48 51c5-15 11-27 20-36 1 15-4 29-15 41" />
      <path d="M14 25c4 1 7 4 9 8M23 15c3 3 5 7 6 11M48 13c1 4 1 8 0 12M63 22c-3 3-5 7-7 11" />
      <path d="M24 49c5-7 13-11 20-10 9 1 15 8 14 16-1 7-8 11-17 11-11 0-21-5-26-12" />
      <path d="M53 55c3 6 3 12 0 17M28 53c-2 6-2 12 1 17M26 61c8 5 18 7 28 5" />
      <path d="m60 23 5 1-4 3M59 13l1-5 3 4" />
    </g>
    <circle cx="60" cy="21" r="1.4" fill="currentColor" />
  </svg>
);

export const ElephantMotif: React.FC<MotifProps> = (props) => (
  <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" {...props}>
    <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      <path d="M27 29C18 23 9 27 8 39c-1 10 4 17 12 18M53 29c9-6 18-2 19 10 1 10-4 17-12 18" />
      <path d="M21 34c0-13 8-21 19-21s19 8 19 21v17c0 8-7 14-19 14s-19-6-19-14V34Z" />
      <path d="M34 47c-1 9 1 18 6 23 5-5 7-14 6-23-1-5-3-8-6-8s-5 3-6 8Z" />
      <path d="M32 42c-3 0-5 2-5 5 0 4 3 6 7 6M48 42c3 0 5 2 5 5 0 4-3 6-7 6" />
      <path d="M31 31c2-2 4-2 6 0M45 31c2-2 4-2 6 0M33 25c4-3 10-3 14 0" />
      <path d="M27 58v10M53 58v10M27 61h26M31 61l4 4 5-4 5 4 4-4" />
      <path d="M13 39c3 1 5 4 6 7M67 39c-3 1-5 4-6 7" />
    </g>
  </svg>
);
