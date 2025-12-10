import React from 'react';
import { Link } from 'react-router-dom';

const Chat = () => {
  return (
    <div className="bg-background-light text-text-light">
      <div className="relative flex h-screen w-full flex-col font-display group/design-root overflow-hidden bg-background-light">
        <div className="flex items-center bg-background-light p-4 pb-2 justify-between shrink-0">
          <Link to="/" className="flex size-12 shrink-0 items-center">
            <span className="material-symbols-outlined text-text-light">arrow_back_ios_new</span>
          </Link>
          <h2 className="text-text-light text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
            AI Chat Assistant
          </h2>
          <div className="flex w-12 items-center justify-end">
            <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-transparent text-text-light gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0">
              <span className="material-symbols-outlined text-text-light">info</span>
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-2">
          <div className="flex flex-col gap-4">
            <div className="flex items-end gap-3">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0"
                data-alt="GlucoAI assistant avatar"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDn_tONVwzbPCGTmhKLg5eYaHHwF7cNK7MRv3mNoS0TdhapSrPujL2jJhZm3w211nhrfNNPwRcr2RFIZqZedRLyBhVo9mnwtkmjaoTqkiP4prdo_fqH3Sf7_jOOMN5tFcEoAJHQV75IyrvIntYJWmHpeOpYrn-3FV_bTkPQGqqn_Wyvsd435mifgH2GIYfQuc0G5SPGk6KzMdOal_XvpYe-O18CzBtuWalxlrO-T_OSgIaJPxYcYjhkMkYbvCvVDjUTGBBCO_ZFSHc")',
                }}
              ></div>
              <div className="flex flex-1 flex-col gap-1 items-start">
                <p className="text-text-muted text-[13px] font-normal leading-normal max-w-[360px]">GlucoAI</p>
                <div className="text-base font-normal leading-normal flex max-w-[360px] rounded-lg rounded-bl-none px-4 py-3 bg-ai-bubble text-text-light">
                  <p>
                    Hi! I'm your diabetes assistant. You can ask me things like 'What's a good snack for low blood
                    sugar?' or 'Help me log my breakfast.'
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-end gap-3 justify-end">
              <div className="flex flex-1 flex-col gap-1 items-end">
                <p className="text-text-muted text-[13px] font-normal leading-normal max-w-[360px] text-right">You</p>
                <div className="text-base font-normal leading-normal flex max-w-[360px] rounded-lg rounded-br-none px-4 py-3 bg-user-bubble text-white">
                  <p>What's a good snack for low blood sugar?</p>
                </div>
              </div>
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0"
                data-alt="User avatar with a gradient background"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC5XQlKG7WfDWwcVNsah14zlc3B9JK1B15AfuZVvfdTeXWEZRB8tGC0iw7qKEUQcg3LZaUt3d44SCTDgCerx2J8zWB4-M4seKxUMVjWSiKxyeUoMRsoeAmKdiTbl1SZ4LeOD_X-t35zmPxUK5G082fw-0QzXfTdHKAFOilmvyX5eAfxDZEn2lQ1DqOFEe1Q2C5F195WKzbfEzyC68aR9WTb7SMfP-1sLt2iBZiCIDya2CEG3fDNW7ynRSmWX--A0Czt4nwYdo3kvJY")',
                }}
              ></div>
            </div>
            <div className="flex items-end gap-3">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0"
                data-alt="GlucoAI assistant avatar"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBthTSGV2lc7Ad-swK8I5ujhWrPeuYwZKOSV7PipaTl0On8x7tWqIZSHB3VBmp8aIW7YTI_ZJbd4SIVddWJ-4z-rmOMX2DnZnl4vkjsfXnOdPO6T0L9Lajx14XXiwI9cYMqkGZMfvfmveuvrmJxwkISdE7sKvE-ilLIjLzujIyJ3t34EY1BMar7Hvs1_tCPtEKkkTbZ-4pw9c0OtU-UkxL7G8Y9GMpYPhGLV_SNpRF6VH63WGkkGjAWDdlEobP2dGi8XYWlKVeYRLE")',
                }}
              ></div>
              <div className="flex flex-1 flex-col gap-1 items-start">
                <p className="text-text-muted text-[13px] font-normal leading-normal max-w-[360px]">GlucoAI</p>
                <div className="text-base font-normal leading-normal flex max-w-[360px] rounded-lg rounded-bl-none px-4 py-3 bg-ai-bubble text-text-light">
                  <p>
                    A good snack for low blood sugar is something with about 15 grams of fast-acting carbs. Some
                    options are a small apple, a handful of raisins, or 4 glucose tablets.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-end gap-3">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0"
                data-alt="GlucoAI assistant avatar"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC64c0wF9BV-uiClAC3HvTLMiL0CJ9iRiCdM_arjWrrvPb9l4kVarbUYJwRrV1-Uwp0sgyQRpIVngJ62F7D3a0946u8rkpdz74AvdH9SVwQDmR9B8kbdNHwVEQjvSg-LIeZPwU_NT2pKkiPwkPQzreMk7PaPHGXZ1bLpGJ4i56XFeFpoh5XGZcQbXEbg9Qms9TvUVTT7Ef9wtCr-3HeGDo9TQoRHgGKq_kmzOa2iRi1gPwk5s1kxlrJYUx8fddeGuJ2AVDyZauL43M")',
                }}
              ></div>
              <div className="flex flex-1 flex-col gap-1 items-start">
                <div className="text-base font-normal leading-normal flex max-w-[360px] rounded-lg rounded-bl-none px-4 py-3 bg-ai-bubble text-text-light">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-text-muted/50 animate-pulse [animation-delay:-0.3s]"></span>
                    <span className="h-2 w-2 rounded-full bg-text-muted/50 animate-pulse [animation-delay:-0.15s]"></span>
                    <span className="h-2 w-2 rounded-full bg-text-muted/50 animate-pulse"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center px-4 py-3 gap-3 bg-background-light shrink-0">
          <label className="flex flex-col min-w-40 h-12 flex-1">
            <div className="flex w-full flex-1 items-stretch rounded-full h-full">
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-text-light focus:outline-0 focus:ring-0 border-none bg-input-bg focus:border-none focus:ring-primary h-full placeholder:text-text-muted px-5 text-base font-normal leading-normal"
                placeholder="Ask me anything..."
                defaultValue=""
              />
            </div>
          </label>
          <button className="flex items-center justify-center shrink-0 size-12 cursor-pointer overflow-hidden rounded-full bg-primary text-white">
            <span className="material-symbols-outlined">arrow_upward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
