import React from 'react';
import { Link } from 'react-router-dom';

const Consultations = () => {
  return (
    <div className="bg-background-light font-display">
      <div className="relative flex min-h-screen w-full flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center border-b border-border-light bg-background-light px-4">
          <h1 className="flex-1 text-center text-lg font-bold text-text-primary">Consultations</h1>
          <button className="flex h-10 w-10 items-center justify-center rounded-full text-primary">
            <span className="material-symbols-outlined">add</span>
          </button>
        </header>
        <nav className="sticky top-16 z-10 bg-background-light">
          <div className="flex border-b border-border-light">
            <Link to="/consultations" className="flex flex-1 flex-col items-center justify-center border-b-[3px] border-primary py-3">
              <p className="text-sm font-bold text-primary">Upcoming</p>
            </Link>
            <Link
              to="/consultations"
              className="flex flex-1 flex-col items-center justify-center border-b-[3px] border-transparent py-3"
            >
              <p className="text-sm font-bold text-text-secondary">Past</p>
            </Link>
          </div>
        </nav>
        <main className="flex-grow p-4 pb-28">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col overflow-hidden rounded-xl border border-border-light bg-white @container">
              <div
                className="aspect-video w-full bg-cover bg-center"
                data-alt="Photo of a smiling female healthcare professional in a clinic."
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCl1-aNJsyAwp2w-eOtlcSKmnp_OiCjUZKvqJrLlHTzCxWrBW_gtGt7l5FE8cBvKOCypsQ8y1l5duw9nTbWqH2aTaO9DhhrTHkCHsD8k3CncSbSIUaffJt4OeF5Mf2gfT0v_L15hVVs4ymkFKf4xc3YR3tUkxyb8BAO7KwG2iXI66gk9mO8Nge5yA7fknwruZwTO3nCzZEv2VXToRI75FvZ125_RXHHPM2h31EylaQOKWzl6gJA81HKNZmOjt0t7ow8DM3718sv7IA")',
                }}
              ></div>
              <div className="flex flex-col gap-4 p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-lg font-bold leading-tight text-text-primary">Dr. Emily Carter</p>
                    <p className="text-base font-normal leading-normal text-text-secondary">Endocrinologist</p>
                  </div>
                  <button className="flex h-8 w-8 items-center justify-center text-text-secondary">
                    <span className="material-symbols-outlined">more_vert</span>
                  </button>
                </div>
                <p className="text-base font-normal leading-normal text-text-secondary">Tomorrow, 10:30 AM</p>
                <button className="flex h-11 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary text-base font-bold text-white">
                  <span className="truncate">Join Call</span>
                </button>
              </div>
            </div>
            <div className="flex flex-col overflow-hidden rounded-xl border border-border-light bg-white @container">
              <div
                className="aspect-video w-full bg-cover bg-center"
                data-alt="Photo of a male healthcare professional smiling at the camera."
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBKenZ-knYCtLuoNUsz_SK7BfIVf1iaEDaTjG-i5VI2o53otZHqFolM-xbnD_iN6RZwH1QWjqeZ7zh__kopwXEXjL2DlVf-QcVfk7p5IhCScvPOWJk_H9p75vKtI8ltqK6oSBKSA5HrvLp0HWh8tAJRp5_u7o_-XzIOW4AtIPfQ1A9W4AcFI4gKf-wbfsEkY3QQTeVEn9oOsnSowpF4nqJF43-wf4GTq8_BV0Fd6w8QJ6Bx2lu2kTihmzYtnmQc3ygW1B5d_MxWQ2Y")',
                }}
              ></div>
              <div className="flex flex-col gap-4 p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-lg font-bold leading-tight text-text-primary">Dr. Alan Grant</p>
                    <p className="text-base font-normal leading-normal text-text-secondary">Dietitian</p>
                  </div>
                  <button className="flex h-8 w-8 items-center justify-center text-text-secondary">
                    <span className="material-symbols-outlined">more_vert</span>
                  </button>
                </div>
                <p className="text-base font-normal leading-normal text-text-secondary">Fri, Nov 24, 2:00 PM</p>
                <button className="flex h-11 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary-light text-base font-bold text-primary">
                  <span className="truncate">Join Call</span>
                </button>
              </div>
            </div>
          </div>
        </main>
        <div className="fixed bottom-0 left-0 right-0 z-20 p-4">
          <button className="flex h-14 w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-primary pl-5 pr-6 text-base font-bold leading-normal tracking-[0.015em] text-white shadow-lg">
            <span className="material-symbols-outlined">add</span>
            <span className="truncate">Book a New Consultation</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Consultations;
