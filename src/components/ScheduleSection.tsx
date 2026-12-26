import React from 'react';
import { Calendar as CalendarIcon, MapPin } from 'lucide-react';
import { DaySchedule } from '../types';

interface ScheduleSectionProps {
  schedules: DaySchedule[];
  locationUrl: string;
}

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({ schedules, locationUrl }) => {
  const renderDay = (schedule: DaySchedule) => (
    <article
      key={schedule.dayNumber}
      className={`relative mx-auto w-full max-w-[675px] rounded-[1.5rem] border border-[#A52A3A] p-2 shadow-[0_24px_65px_-38px_rgba(73,24,32,0.55)] sm:p-3 aspect-[675/1200] ${
        schedule.dayNumber === 1 ? 'bg-day-one-card' : 'bg-day-two-card'
      }`}
    >
      <div
        className={`absolute flex flex-col overflow-hidden rounded-[1rem] ${
          schedule.dayNumber === 1
            ? 'left-[6%] right-[4%] top-[15%] h-[55%] justify-center px-2 py-1 sm:px-4 sm:py-2'
            : 'left-[21.5%] right-[17.5%] top-[12.5%] h-[42.5%] justify-center px-1 py-1 sm:px-2 sm:py-2'
        }`}
      >
        <header className="relative px-1 pb-1 pt-0 text-center sm:px-6 sm:pb-2 sm:pt-2">
          <div className="relative mx-auto max-w-lg px-1 pb-1 pt-0 text-center sm:px-8 sm:pb-4 sm:pt-5">
            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#A52A3A] sm:text-[10px] sm:tracking-[0.3em]">
              {schedule.dayNumber === 1 ? 'The festivities begin' : 'The wedding day'}
            </p>
            <h3 className="font-serif-display text-2xl font-bold leading-none text-[#493A36] sm:mt-1 sm:text-5xl">
              Day {schedule.dayNumber}
            </h3>
            <div className="mx-auto my-1 h-px max-w-xs bg-[#A52A3A]/30 sm:my-4" />
            <p className="inline-flex items-center gap-1 rounded-full border border-[#A52A3A]/25 bg-[#F1E4E2] px-2 py-1 text-[8px] font-bold uppercase tracking-wide text-[#8D293C] sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs">
              <CalendarIcon className="h-3.5 w-3.5" />
              {schedule.date}
            </p>
            <a
              href={locationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto mt-0 flex min-h-6 w-fit items-center justify-center gap-1 text-[10px] leading-tight text-[#675A53] transition-colors hover:text-[#A52A3A] sm:mt-2 sm:min-h-8 sm:gap-1.5 sm:text-xs"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#A52A3A]" />
              {schedule.events[0]?.location}
            </a>
          </div>
        </header>

        <ol className="mx-auto grid w-full max-w-[500px] grid-cols-2 gap-x-2 gap-y-1 px-1 py-0 sm:gap-x-6 sm:gap-y-4 sm:px-6 sm:py-1">
          {schedule.events.map((event, index) => (
            <li
              key={event.id}
              className={`flex min-w-0 flex-col items-center text-center ${
                schedule.events.length % 2 === 1 && index === schedule.events.length - 1
                  ? 'col-span-2 justify-self-center'
                  : index % 2 === 1
                    ? 'translate-y-4 sm:translate-y-7'
                    : ''
              }`}
            >
              <h4 className="schedule-event-strong font-serif-display text-lg font-black leading-tight text-[#8D293C] sm:text-3xl">
                {event.title}
              </h4>
              <time className="schedule-event-strong mt-0.5 font-serif-display text-base font-black italic leading-tight text-[#405A36] sm:mt-1 sm:text-2xl">
                {event.time}
              </time>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );

  return (
    <section id="schedule" className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto flex max-w-3xl flex-col gap-7 sm:gap-9">
        {schedules.map(renderDay)}
      </div>
    </section>
  );
};
