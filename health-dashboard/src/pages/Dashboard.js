import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="bg-background-light font-display">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        <header className="sticky top-0 z-10 flex flex-col gap-2 bg-background-light/80 backdrop-blur-sm p-4 pb-2">
          <div className="flex h-12 items-center justify-between">
            <div className="flex size-12 shrink-0 items-center">
              <div
                className="aspect-square size-10 rounded-full bg-cover bg-center bg-no-repeat"
                data-alt="User profile picture of Alex"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC7CXkgj0Y6mreYFYB88gdZN-TtdDFAIq_mbNznz9__26JGNt-L9aywVfV2PFiRVNtVManlhD3BU4qTa6rMCnweImgQ-jPHshR0WcwwxeesZIMW5h9-WhfvaKskmgqwXMar76dc8FbAvnLnMrPyEO6jV7Zjdu5KPsz-G_eOwWD2f6xE_6Iu2Qiv3BkQbqOsZLWnkryTyhxKp1RPEvL-p67fHg-ZUQb08MqvfIcz3ui1YX7qNQ-24jyNJVEZzO_UV5SmxtVY8Mbd6Bs")',
                }}
              ></div>
            </div>
            <div className="flex w-12 items-center justify-end">
              <Link to="/settings" className="flex h-12 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-transparent p-0 text-base font-bold leading-normal tracking-[0.015em] text-text-primary min-w-0">
                <span className="material-symbols-outlined text-text-primary" style={{ fontSize: '28px' }}>
                  settings
                </span>
              </Link>
            </div>
          </div>
          <p className="font-display tracking-light text-[28px] font-bold leading-tight text-text-primary">
            Good Morning, Alex
          </p>
        </header>
        <main className="flex-grow pb-24">
          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2">
            <Link to="/chat" className="flex items-stretch justify-between gap-4 rounded-xl bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
              <div className="flex flex-1 flex-col justify-center gap-1">
                <p className="font-display text-base font-bold leading-tight text-text-primary">
                  AI Health Assistant
                </p>
                <p className="font-display text-sm font-normal leading-normal text-text-secondary">
                  Chat about your symptoms
                </p>
              </div>
              <div className="flex items-center justify-center">
                <span className="material-symbols-outlined text-primary" style={{ fontSize: '36px' }}>
                  smart_toy
                </span>
              </div>
            </Link>
            <Link to="/consultations" className="flex items-stretch justify-between gap-4 rounded-xl bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
              <div className="flex flex-1 flex-col justify-center gap-1">
                <p className="font-display text-base font-bold leading-tight text-text-primary">
                  My Consultations
                </p>
                <p className="font-display text-sm font-normal leading-normal text-text-secondary">
                  View upcoming appointments
                </p>
              </div>
              <div className="flex items-center justify-center">
                <span className="material-symbols-outlined text-primary" style={{ fontSize: '36px' }}>
                  medical_services
                </span>
              </div>
            </Link>
          </div>
          <div className="px-4 py-2">
            <Link to="/blood-glucose" className="flex flex-1 flex-col gap-2 rounded-xl bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
              <p className="font-display text-base font-medium leading-normal text-text-primary">Blood Glucose</p>
              <p className="font-display tracking-light truncate text-[32px] font-bold leading-tight text-text-primary">
                110 mg/dL
              </p>
              <div className="flex items-center gap-2">
                <p className="font-display text-base font-normal leading-normal text-text-secondary">
                  Today, 8:15 AM
                </p>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-green-500" style={{ fontSize: '16px' }}>
                    arrow_upward
                  </span>
                  <p className="font-display text-base font-medium leading-normal text-green-500">+5%</p>
                </div>
              </div>
              <div className="flex min-h-[180px] flex-1 flex-col gap-8 py-4">
                <svg
                  fill="none"
                  height="148"
                  preserveAspectRatio="none"
                  viewBox="-3 0 478 150"
                  width="100%"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25V149H326.769H0V109Z"
                    fill="url(#paint0_linear_light)"
                  ></path>
                  <path
                    d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25"
                    stroke="#6B8AFE"
                    strokeLinecap="round"
                    strokeWidth="3"
                  ></path>
                  <defs>
                    <linearGradient
                      gradientUnits="userSpaceOnUse"
                      id="paint0_linear_light"
                      x1="236"
                      x2="236"
                      y1="1"
                      y2="149"
                    >
                      <stop stopColor="#E9EEFF"></stop>
                      <stop offset="1" stopColor="#E9EEFF" stopOpacity="0"></stop>
                    </linearGradient>
                  </defs>
                </svg>
                <div className="flex justify-around">
                  <p className="font-display text-[13px] font-bold leading-normal tracking-[0.015em] text-text-secondary">
                    12 AM
                  </p>
                  <p className="font-display text-[13px] font-bold leading-normal tracking-[0.015em] text-text-secondary">
                    6 AM
                  </p>
                  <p className="font-display text-[13px] font-bold leading-normal tracking-[0.015em] text-text-secondary">
                    12 PM
                  </p>
                  <p className="font-display text-[13px] font-bold leading-normal tracking-[0.015em] text-text-secondary">
                    6 PM
                  </p>
                  <p className="font-display text-[13px] font-bold leading-normal tracking-[0.015em] text-text-secondary">
                    Now
                  </p>
                </div>
              </div>
            </Link>
          </div>
          <div className="p-4">
            <div className="flex flex-col items-stretch justify-start rounded-xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
              <div
                className="aspect-video w-full rounded-t-xl bg-cover bg-center bg-no-repeat"
                data-alt="A vibrant and healthy meal with fresh vegetables and lean protein"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAJLdf1wSCgDlLmQlLG08kTIXeL1gCReH8uWA2jfpejjoTiTQW7eycB0309siIl07czb1bVVXjkzp82VgocITRStzRBClAkQ4q6q9qrS89JwNwIeegDQoKHEEht4HEdUN7-gkIz_jkw3by9zl6DY_uQmUoZUl_1quznuiOTxEMOjulg75sjhalCNjJxa4mJgS497BncEurmlysNdLXeWnLp4Mi2qsffSFCTxiqZUOaypWT3OAV8gaht2Yf_77X42_V-hbKO_RYotoE")',
                }}
              ></div>
              <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-2 p-4">
                <p className="font-display text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary">
                  Today's Intake
                </p>
                <div className="flex items-end justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <p className="font-display text-base font-normal leading-normal text-text-secondary">
                      1200 / 2000 kcal
                    </p>
                    <p className="font-display text-base font-normal leading-normal text-text-secondary">
                      Carbs: 150g | Protein: 60g
                    </p>
                  </div>
                  <button className="flex h-10 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-primary-light px-4 text-sm font-medium leading-normal text-primary">
                    <span className="truncate">Log Meal</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
        <button className="fixed bottom-24 right-4 z-20 flex h-14 w-14 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary shadow-lg shadow-primary/30">
          <span
            className="material-symbols-outlined"
            style={{ fontSize: '28px', fontVariationSettings: "'FILL' 1, 'wght' 600" }}
          >
            add
          </span>
        </button>
        <nav className="fixed bottom-0 left-0 right-0 z-10 flex h-20 justify-around border-t border-border-color bg-background-light">
          <Link to="/" className="flex flex-1 flex-col items-center justify-center gap-1 text-primary">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 700" }}>
              dashboard
            </span>
            <span className="font-display text-xs font-medium">Dashboard</span>
          </Link>
          <Link to="/dietary" className="flex flex-1 flex-col items-center justify-center gap-1 text-text-secondary">
            <span className="material-symbols-outlined">book</span>
            <span className="font-display text-xs font-medium">Logbook</span>
          </Link>
          <Link to="/consultations" className="flex flex-1 flex-col items-center justify-center gap-1 text-text-secondary">
            <span className="material-symbols-outlined">event_note</span>
            <span className="font-display text-xs font-medium">Consult</span>
          </Link>
          <Link to="/settings" className="flex flex-1 flex-col items-center justify-center gap-1 text-text-secondary">
            <span className="material-symbols-outlined">person</span>
            <span className="font-display text-xs font-medium">Profile</span>
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default Dashboard;
