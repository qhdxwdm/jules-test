import React from 'react';

const BloodGlucose = () => {
  return (
    <div className="bg-background-light font-display">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        <header className="sticky top-0 z-10 bg-background-light/80 backdrop-blur-sm">
          <div className="flex items-center p-4">
            <div className="flex size-12 shrink-0 items-center justify-start">
              <span className="material-symbols-outlined text-text-primary">arrow_back_ios_new</span>
            </div>
            <h1 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary">
              Blood Glucose
            </h1>
            <div className="flex w-12 items-center justify-end">
              <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary text-white">
                <span className="material-symbols-outlined font-semibold">add</span>
              </button>
            </div>
          </div>
        </header>
        <main className="flex flex-col gap-4 px-4 pb-8">
          <div className="flex py-3">
            <div className="flex h-10 flex-1 items-center justify-center rounded-full bg-slate-100 p-1">
              <label className="flex h-full flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-full px-2 text-sm font-medium leading-normal text-text-secondary has-[:checked]:bg-white has-[:checked]:text-text-primary has-[:checked]:shadow-sm">
                <span className="truncate">Day</span>
                <input className="sr-only" name="timeframe" type="radio" value="Day" />
              </label>
              <label className="flex h-full flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-full px-2 text-sm font-medium leading-normal text-text-secondary has-[:checked]:bg-white has-[:checked]:text-text-primary has-[:checked]:shadow-sm">
                <span className="truncate">Week</span>
                <input defaultChecked className="sr-only" name="timeframe" type="radio" value="Week" />
              </label>
              <label className="flex h-full flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-full px-2 text-sm font-medium leading-normal text-text-secondary has-[:checked]:bg-white has-[:checked]:text-text-primary has-[:checked]:shadow-sm">
                <span className="truncate">Month</span>
                <input className="sr-only" name="timeframe" type="radio" value="Month" />
              </label>
            </div>
          </div>
          <div className="flex w-full flex-1 flex-col gap-2 rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <p className="text-base font-medium leading-normal text-text-primary">This Week's Trend</p>
            <p className="text-[32px] font-bold leading-tight tracking-tight text-text-primary">
              120 <span className="text-xl font-medium text-text-secondary">mg/dL</span>
            </p>
            <div className="flex items-center gap-2">
              <p className="text-sm font-normal leading-normal text-text-secondary">Oct 23 - Oct 29</p>
              <div className="flex items-center gap-1 text-red-500">
                <span className="material-symbols-outlined text-base">arrow_downward</span>
                <p className="text-sm font-medium leading-normal">-2%</p>
              </div>
            </div>
            <div className="flex min-h-[180px] flex-1 flex-col gap-6 py-4">
              <svg
                fill="none"
                height="100%"
                preserveAspectRatio="none"
                viewBox="0 0 420 150"
                width="100%"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    gradientUnits="userSpaceOnUse"
                    id="chartGradient"
                    x1="210"
                    x2="210"
                    y1="0"
                    y2="150"
                  >
                    <stop stopColor="#8697C4" stopOpacity="0.3"></stop>
                    <stop offset="1" stopColor="#8697C4" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>
                <path
                  d="M0 109C29.9999 109 29.9999 21 60 21C90 21 90 41 120 41C150 41 150 93 180 93C210 93 210 33 240 33C270 33 270 101 300 101C330 101 330 61 360 61C390 61 390 121 420 121"
                  stroke="#8697C4"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                ></path>
                <path
                  d="M0 109C29.9999 109 29.9999 21 60 21C90 21 90 41 120 41C150 41 150 93 180 93C210 93 210 33 240 33C270 33 270 101 300 101C330 101 330 61 360 61C390 61 390 121 420 121V150H0V109Z"
                  fill="url(#chartGradient)"
                ></path>
              </svg>
              <div className="flex justify-between">
                <p className="text-xs font-bold leading-normal tracking-wide text-text-secondary">Mon</p>
                <p className="text-xs font-bold leading-normal tracking-wide text-text-secondary">Tue</p>
                <p className="text-xs font-bold leading-normal tracking-wide text-text-secondary">Wed</p>
                <p className="text-xs font-bold leading-normal tracking-wide text-text-secondary">Thu</p>
                <p className="text-xs font-bold leading-normal tracking-wide text-text-secondary">Fri</p>
                <p className="text-xs font-bold leading-normal tracking-wide text-text-secondary">Sat</p>
                <p className="text-xs font-bold leading-normal tracking-wide text-text-secondary">Sun</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <p className="text-sm font-medium leading-normal text-text-secondary">Average</p>
              <p className="text-2xl font-bold leading-tight tracking-tight text-text-primary">
                115 <span className="text-base font-medium">mg/dL</span>
              </p>
            </div>
            <div className="flex flex-col gap-1.5 rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <p className="text-sm font-medium leading-normal text-text-secondary">High</p>
              <p className="text-2xl font-bold leading-tight tracking-tight text-text-primary">
                140 <span className="text-base font-medium">mg/dL</span>
              </p>
            </div>
            <div className="flex flex-col gap-1.5 rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <p className="text-sm font-medium leading-normal text-text-secondary">Low</p>
              <p className="text-2xl font-bold leading-tight tracking-tight text-text-primary">
                90 <span className="text-base font-medium">mg/dL</span>
              </p>
            </div>
            <div className="flex flex-col gap-1.5 rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <p className="text-sm font-medium leading-normal text-text-secondary">Readings</p>
              <p className="text-2xl font-bold leading-tight tracking-tight text-text-primary">21</p>
            </div>
          </div>
          <h2 className="px-1 pt-4 pb-2 text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary">
            Recent Readings
          </h2>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-4 rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary-light text-primary">
                <span className="material-symbols-outlined">water_drop</span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-text-primary">128 mg/dL</p>
                <p className="text-sm text-text-secondary">After Breakfast</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-text-primary">9:41 AM</p>
                <p className="text-xs text-text-secondary">Today</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary-light text-primary">
                <span className="material-symbols-outlined">water_drop</span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-text-primary">95 mg/dL</p>
                <p className="text-sm text-text-secondary">Fasting</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-text-primary">7:15 AM</p>
                <p className="text-xs text-text-secondary">Today</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary-light text-primary">
                <span className="material-symbols-outlined">water_drop</span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-text-primary">135 mg/dL</p>
                <p className="text-sm text-text-secondary">After Dinner</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-text-primary">8:30 PM</p>
                <p className="text-xs text-text-secondary">Yesterday</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary-light text-primary">
                <span className="material-symbols-outlined">water_drop</span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-text-primary">102 mg/dL</p>
                <p className="text-sm text-text-secondary">Before Lunch</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-text-primary">12:05 PM</p>
                <p className="text-xs text-text-secondary">Yesterday</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BloodGlucose;
