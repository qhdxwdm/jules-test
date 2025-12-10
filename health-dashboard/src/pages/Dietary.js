import React from 'react';
import { Link } from 'react-router-dom';

const Dietary = () => {
  return (
    <div className="bg-background-light">
      <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light font-display group/design-root overflow-x-hidden">
        <div className="flex-1 pb-28">
          <div className="sticky top-0 z-10 bg-background-light pt-safe-top">
            <div className="flex items-center p-4 pb-2 justify-between">
              <Link to="/" className="flex size-12 shrink-0 items-center justify-start text-text-light">
                <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
              </Link>
              <h1 className="text-text-light text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
                Tuesday, 24 Oct
              </h1>
              <button className="flex size-12 shrink-0 items-center justify-end text-text-light">
                <span className="material-symbols-outlined text-2xl">arrow_forward_ios</span>
              </button>
            </div>
          </div>
          <div className="px-4">
            <h2 className="text-text-light text-[22px] font-bold leading-tight tracking-[-0.015em] pt-5 pb-3">
              Daily Summary
            </h2>
            <div className="flex flex-col gap-4 rounded-xl bg-card-light p-4 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="relative flex size-20 items-center justify-center">
                  <svg className="size-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                      className="stroke-progress-bg-light"
                      cx="50"
                      cy="50"
                      fill="transparent"
                      r="46"
                      strokeWidth="8"
                    ></circle>
                    <circle
                      className="stroke-primary"
                      cx="50"
                      cy="50"
                      fill="transparent"
                      r="46"
                      strokeDasharray="289.027"
                      strokeDashoffset="63.58"
                      strokeLinecap="round"
                      strokeWidth="8"
                    ></circle>
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-lg font-bold text-text-light">1800</span>
                    <span className="text-xs text-text-light-muted">kcal</span>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-lg font-bold text-text-light">Calories</p>
                  <p className="text-sm font-normal leading-normal text-text-light-muted">2200 kcal goal</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <p className="text-text-light text-sm font-medium leading-normal">Carbs</p>
                  <div className="h-1.5 w-full rounded-full bg-progress-bg-light">
                    <div className="h-1.5 rounded-full bg-primary" style={{ width: '75%' }}></div>
                  </div>
                  <p className="text-text-light-muted text-xs font-normal">150 / 200g</p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-text-light text-sm font-medium leading-normal">Protein</p>
                  <div className="h-1.5 w-full rounded-full bg-progress-bg-light">
                    <div className="h-1.5 rounded-full bg-primary" style={{ width: '75%' }}></div>
                  </div>
                  <p className="text-text-light-muted text-xs font-normal">75 / 100g</p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-text-light text-sm font-medium leading-normal">Fat</p>
                  <div className="h-1.5 w-full rounded-full bg-progress-bg-light">
                    <div className="h-1.5 rounded-full bg-primary" style={{ width: '71%' }}></div>
                  </div>
                  <p className="text-text-light-muted text-xs font-normal">50 / 70g</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 px-4 mt-6">
            <div className="flex flex-col rounded-xl bg-card-light shadow-sm">
              <div className="flex items-center justify-between p-4">
                <div>
                  <h3 className="text-lg font-bold text-text-light">Breakfast</h3>
                  <p className="text-sm text-text-light-muted">450 kcal</p>
                </div>
                <span className="material-symbols-outlined text-text-light-muted">expand_more</span>
              </div>
              <div className="border-t border-border-light px-4 py-3">
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-base text-text-light">Scrambled Eggs</p>
                    <p className="text-sm text-text-light-muted">2 large</p>
                  </div>
                  <p className="text-base font-medium text-text-light">180 kcal</p>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-base text-text-light">Whole Wheat Toast</p>
                    <p className="text-sm text-text-light-muted">1 slice</p>
                  </div>
                  <p className="text-base font-medium text-text-light">90 kcal</p>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-base text-text-light">Orange Juice</p>
                    <p className="text-sm text-text-light-muted">1 cup</p>
                  </div>
                  <p className="text-base font-medium text-text-light">180 kcal</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col rounded-xl bg-card-light shadow-sm">
              <div className="flex items-center justify-between p-4">
                <div>
                  <h3 className="text-lg font-bold text-text-light">Lunch</h3>
                  <p className="text-sm text-text-light-muted">No food logged yet</p>
                </div>
                <span className="material-symbols-outlined text-text-light-muted">expand_more</span>
              </div>
            </div>
            <div className="flex flex-col rounded-xl bg-card-light shadow-sm">
              <div className="flex items-center justify-between p-4">
                <div>
                  <h3 className="text-lg font-bold text-text-light">Dinner</h3>
                  <p className="text-sm text-text-light-muted">No food logged yet</p>
                </div>
                <span className="material-symbols-outlined text-text-light-muted">expand_more</span>
              </div>
            </div>
            <div className="flex flex-col rounded-xl bg-card-light shadow-sm">
              <div className="flex items-center justify-between p-4">
                <div>
                  <h3 className="text-lg font-bold text-text-light">Snacks</h3>
                  <p className="text-sm text-text-light-muted">No food logged yet</p>
                </div>
                <span className="material-symbols-outlined text-text-light-muted">expand_more</span>
              </div>
            </div>
          </div>
          <div className="fixed bottom-24 right-4 z-20 sm:bottom-28 sm:right-6">
            <button className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg">
              <span className="material-symbols-outlined text-3xl">add</span>
            </button>
          </div>
        </div>
        <div className="fixed bottom-0 left-0 right-0 z-10 border-t border-border-light bg-card-light pb-safe-bottom">
          <div className="flex h-20 items-center justify-around px-2">
            <Link to="/" className="flex flex-col items-center gap-1 text-text-light-muted">
              <span className="material-symbols-outlined">home</span>
              <span className="text-xs font-medium">Home</span>
            </Link>
            <Link to="/blood-glucose" className="flex flex-col items-center gap-1 text-text-light-muted">
              <span className="material-symbols-outlined">glucose</span>
              <span className="text-xs font-medium">Glucose</span>
            </Link>
            <Link to="/dietary" className="flex flex-col items-center gap-1 text-primary">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                restaurant
              </span>
              <span className="text-xs font-bold">Dietary</span>
            </Link>
            <Link to="/chat" className="flex flex-col items-center gap-1 text-text-light-muted">
              <span className="material-symbols-outlined">chat_bubble</span>
              <span className="text-xs font-medium">Chat</span>
            </Link>
            <Link to="/settings" className="flex flex-col items-center gap-1 text-text-light-muted">
              <span className="material-symbols-outlined">person</span>
              <span className="text-xs font-medium">Profile</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dietary;
