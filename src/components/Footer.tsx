import React from 'react';
import { WeddingDetails } from '../types';

interface FooterProps {
  details: WeddingDetails;
}

export const Footer: React.FC<FooterProps> = ({ details }) => {
  return (
    <footer className="px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8">
      <div className="mx-auto w-full max-w-[675px] rounded-[1.5rem] border border-[#D5B875] bg-last-card p-2.5 shadow-[0_20px_55px_-35px_rgba(73,24,32,0.6)] aspect-[675/1200]">
        <div className="relative mx-auto flex h-full w-full max-w-[520px] flex-col justify-center overflow-hidden rounded-[1rem] px-5 py-8 text-center sm:px-10">
          <div className="mb-5 inline-flex items-center justify-center self-center rounded-full border border-[#A52A3A]/25 bg-[#F1E4E2] px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A52A3A]">
            With love and gratitude
          </div>
          <h2 className="font-serif-display text-4xl font-bold leading-tight text-[#493A36] sm:text-5xl">
            We hope you can make it
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#675A53] sm:text-base">
            It would mean so much to celebrate these special days together. We can&apos;t wait to share them with you.
          </p>
          <div className="mx-auto my-6 h-px w-20 bg-[#A52A3A]/40" />
          <p className="font-serif-display text-2xl italic text-[#A52A3A] sm:text-3xl">
            {details.groomName} & {details.brideName}
          </p>
        </div>
      </div>
    </footer>
  );
};
