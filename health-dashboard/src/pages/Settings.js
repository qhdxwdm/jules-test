import React from 'react';
import { Link } from 'react-router-dom';

const Settings = () => {
  return (
    <div className="font-display bg-background">
      <div className="relative flex h-auto min-h-screen w-full flex-col bg-background group/design-root overflow-x-hidden">
        <div className="flex items-center bg-background p-4 pb-2 justify-between">
          <Link to="/" className="flex size-12 shrink-0 items-center">
            <span className="material-symbols-outlined text-text-primary">arrow_back_ios_new</span>
          </Link>
          <h2 className="text-text-primary text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
            Settings &amp; Profile
          </h2>
          <div className="flex size-12 shrink-0 items-center"></div>
        </div>
        <div className="flex p-4 @container">
          <div className="flex w-full flex-col gap-4 @[520px]:flex-row @[520px]:justify-between @[520px]:items-center">
            <div className="flex gap-4">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-20 w-20 min-h-20"
                data-alt="User's profile avatar"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC7amTCVn7CIuWVB6qWICjJAVLLAnBF1gsvZX0IPxnu9ph6SsPKqEBQD54vlSvPu_dIjLXtns0Riw0Gcod1jhFlwnP1ajE_azMX1_rd0xa21aJ_IBoxpty9mnS1DlZ1ni4NXOc2caQcaRXIk4tbYuiWzZTOogHB3s1Gyi010gzgzyHtjtDPHd6lLpIPMWhmTaqY0v8EpP1TrK4pnM1BDVUHfyJGSMWttqCf1DjmOf3VvQOKuxN9SPotByIMcrgkcR7ypBj3U0Sm2Mc")',
                }}
              ></div>
              <div className="flex flex-col justify-center">
                <p className="text-text-primary text-[22px] font-bold leading-tight tracking-[-0.015em]">
                  Alex Johnson
                </p>
                <p className="text-text-secondary text-base font-normal leading-normal">alex.j@email.com</p>
              </div>
            </div>
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-100 text-text-primary text-sm font-bold leading-normal tracking-[0.015em] w-full max-w-[480px] @[480px]:w-auto">
              <span className="truncate">Edit Profile</span>
            </button>
          </div>
        </div>
        <div className="px-4">
          <div className="h-px w-full bg-border-color"></div>
        </div>
        <h3 className="text-text-secondary text-base font-medium uppercase tracking-wider px-4 pb-2 pt-6">
          General Settings
        </h3>
        <div className="flex flex-col mx-4 rounded-lg bg-surface overflow-hidden border border-border-color">
          <div className="flex items-center gap-4 bg-transparent px-4 min-h-14 justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
                <span className="material-symbols-outlined text-primary">notifications</span>
              </div>
              <p className="text-text-primary text-base font-normal leading-normal flex-1 truncate">Notifications</p>
            </div>
            <div className="shrink-0">
              <label className="relative inline-flex cursor-pointer items-center">
                <input defaultChecked className="peer sr-only" type="checkbox" value="" />
                <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
              </label>
            </div>
          </div>
          <div className="pl-16 pr-4">
            <div className="h-px w-full bg-border-color"></div>
          </div>
          <div className="flex items-center gap-4 bg-transparent px-4 min-h-14 justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
                <span className="material-symbols-outlined text-primary">alarm</span>
              </div>
              <p className="text-text-primary text-base font-normal leading-normal flex-1 truncate">Reminders</p>
            </div>
            <div className="shrink-0">
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </div>
          </div>
          <div className="pl-16 pr-4">
            <div className="h-px w-full bg-border-color"></div>
          </div>
          <div className="flex items-center gap-4 bg-transparent px-4 min-h-14 justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
                <span className="material-symbols-outlined text-primary">devices</span>
              </div>
              <p className="text-text-primary text-base font-normal leading-normal flex-1 truncate">
                Connected Devices
              </p>
            </div>
            <div className="shrink-0">
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </div>
          </div>
        </div>
        <h3 className="text-text-secondary text-base font-medium uppercase tracking-wider px-4 pb-2 pt-6">
          Security &amp; Privacy
        </h3>
        <div className="flex flex-col mx-4 rounded-lg bg-surface overflow-hidden border border-border-color">
          <div className="flex items-center gap-4 bg-transparent px-4 min-h-14 justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
                <span className="material-symbols-outlined text-primary">privacy_tip</span>
              </div>
              <p className="text-text-primary text-base font-normal leading-normal flex-1 truncate">
                Data &amp; Privacy
              </p>
            </div>
            <div className="shrink-0">
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </div>
          </div>
          <div className="pl-16 pr-4">
            <div className="h-px w-full bg-border-color"></div>
          </div>
          <div className="flex items-center gap-4 bg-transparent px-4 min-h-14 justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
                <span className="material-symbols-outlined text-primary">password</span>
              </div>
              <p className="text-text-primary text-base font-normal leading-normal flex-1 truncate">
                Change Password
              </p>
            </div>
            <div className="shrink-0">
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </div>
          </div>
        </div>
        <h3 className="text-text-secondary text-base font-medium uppercase tracking-wider px-4 pb-2 pt-6">
          Support
        </h3>
        <div className="flex flex-col mx-4 rounded-lg bg-surface overflow-hidden border border-border-color">
          <div className="flex items-center gap-4 bg-transparent px-4 min-h-14 justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
                <span className="material-symbols-outlined text-primary">help</span>
              </div>
              <p className="text-text-primary text-base font-normal leading-normal flex-1 truncate">Help Center</p>
            </div>
            <div className="shrink-0">
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </div>
          </div>
          <div className="pl-16 pr-4">
            <div className="h-px w-full bg-border-color"></div>
          </div>
          <div className="flex items-center gap-4 bg-transparent px-4 min-h-14 justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
                <span className="material-symbols-outlined text-primary">support_agent</span>
              </div>
              <p className="text-text-primary text-base font-normal leading-normal flex-1 truncate">
                Contact Support
              </p>
            </div>
            <div className="shrink-0">
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </div>
          </div>
          <div className="pl-16 pr-4">
            <div className="h-px w-full bg-border-color"></div>
          </div>
          <div className="flex items-center gap-4 bg-transparent px-4 min-h-14 justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
                <span className="material-symbols-outlined text-primary">info</span>
              </div>
              <p className="text-text-primary text-base font-normal leading-normal flex-1 truncate">About App</p>
            </div>
            <div className="shrink-0">
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </div>
          </div>
        </div>
        <div className="p-4 mt-4">
          <button className="flex w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-transparent text-red-500 text-base font-bold leading-normal">
            <span className="truncate">Log Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
