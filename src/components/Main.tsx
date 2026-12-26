import React, { useState, useEffect } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { WeddingDetails } from '../types';

interface MainProps {
  details: WeddingDetails;
}

export const Main: React.FC<MainProps> = ({ details }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date(details.weddingDateIso).getTime();

    const updateCountdown = () => {
      const difference = targetDate - Date.now();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [details.weddingDateIso]);

  const countdownUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section id="main" className="bg-editorial-grid px-4 pb-12 pt-24 text-[#493A36] sm:px-6 sm:pb-16 sm:pt-28 lg:px-8">
      <article className="mx-auto box-border w-[calc(100%-1.5rem)] max-w-[675px] rounded-[1.5rem] border border-[#D5B875] bg-first-card p-2.5 shadow-[0_24px_70px_-38px_rgba(73,24,32,0.6)] aspect-[675/1200]">
        <div className="relative mx-auto flex h-full w-full max-w-[520px] translate-y-16 flex-col items-center justify-start overflow-hidden rounded-[1rem] px-5 pb-5 pt-12 text-center sm:translate-y-20 sm:justify-center sm:px-10 sm:pb-8 sm:pt-12">
          <div className="-mt-3 mb-3 inline-flex items-center justify-center self-center rounded-full border border-[#A52A3A]/25 bg-[#F1E4E2] px-3 py-1.5 font-serif-display text-[10px] font-bold uppercase tracking-[0.16em] text-[#A52A3A] sm:mt-0 sm:mb-4 sm:px-4 sm:text-sm sm:tracking-[0.25em]">
            || Shree Ganeshay Namah ||
          </div>

          <h1 className="mx-auto flex w-fit max-w-full items-center justify-center whitespace-nowrap font-serif-display text-4xl font-semibold leading-[0.88] tracking-tight text-[#493A36] sm:text-7xl">
            <span className="flex items-center">
              <span>{details.groomName}</span>
              <span className="px-2 py-2 font-normal italic text-[#A52A3A] sm:px-6 sm:py-0">&</span>
            </span>
            <span>{details.brideName}</span>
          </h1>
          <div className="mx-auto mt-3 mb-1 grid max-w-xl grid-cols-2 divide-x divide-[#A52A3A]/20 border-y border-[#A52A3A]/25 py-1 text-[10px] leading-relaxed text-[#493A36] sm:mt-4 sm:mb-1 sm:py-3 sm:text-sm">
            <p className="min-w-0 px-2 py-2 sm:px-5 sm:py-0">Son of Ashokkumar and Nayanaben Patel</p>
            <p className="min-w-0 px-2 py-2 sm:px-5 sm:py-0">Daughter of Rajeshkumar and Gitaben Patel</p>
          </div>

          <p className="mx-auto mt-1 max-w-lg font-serif-display text-lg italic leading-relaxed text-[#675A53] sm:mt-1 sm:text-xl">
            Joyfully invite you to celebrate their wedding
          </p>

          <div className="mx-auto mb-3 grid max-w-xl grid-cols-2 gap-2 sm:mb-4 sm:gap-3">
            <div className="flex min-h-14 items-center justify-center gap-2 rounded-lg bg-[#F8EFEB] px-2 py-2 text-center text-[9px] leading-snug font-semibold uppercase tracking-wide text-[#493A36] sm:min-h-16 sm:px-3 sm:text-xs">
              <Calendar className="h-4 w-4 shrink-0 text-[#A52A3A]" />
              <span>
                Friday, June 4
                <br />
                Saturday, June 5, 2027
              </span>
            </div>
            <a
              href="https://www.google.com/maps/place/Bridlewood+of+Madison/@32.5683555,-90.17173,862m/data=!3m2!1e3!4b1!4m6!3m5!1s0x8629c51690047989:0xac5b7cfebfbff463!8m2!3d32.5683555!4d-90.17173!16s%2Fg%2F11fxvfjkmq?entry=ttu&g_ep=EgoyMDI2MDcyNy4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-center gap-2 rounded-lg bg-[#F8EFEB] px-2 py-2 text-center text-[9px] leading-snug font-semibold uppercase tracking-wide text-[#493A36] transition-colors hover:bg-[#F1E4E2] sm:min-h-16 sm:px-3 sm:text-xs"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#A52A3A]" />
              <span>
                Bridlewood of Madison
                <br />
                Madison, MS
              </span>
            </a>
          </div>

          <div className="mx-auto max-w-xl border-t border-[#A52A3A]/20 pt-3 sm:pt-4">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.28em] text-[#A52A3A]">
              Counting down to the celebration
            </p>
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {countdownUnits.map(({ label, value }) => (
                <div key={label} className="rounded-lg border border-[#A52A3A]/20 bg-[#F8EFEB] px-1 py-3 sm:py-4">
                  <span className="block font-serif-display text-2xl font-bold leading-none text-[#A52A3A] sm:text-4xl">
                    {value}
                  </span>
                  <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.12em] text-[#675A53] sm:text-[10px] sm:tracking-[0.2em]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </article>
    </section>
  );
};
