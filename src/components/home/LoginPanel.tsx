"use client";

import { siteConfig } from "@/lib/config";

export function LoginPanel() {
  const { account } = siteConfig;

  return (
    <aside className="portal-card portal-login" id="support">
      <h2 className="portal-card-title">{account.title}</h2>
      <form action={account.loginAction} method="post" className="portal-login-form">
        <label className="portal-field">
          <span className="portal-field-icon" aria-hidden>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </span>
          <input type="text" name="username" placeholder="Tên đăng nhập" required />
        </label>
        <label className="portal-field">
          <span className="portal-field-icon" aria-hidden>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 8h-1V6c0-2.8-2.2-5-5-5S7 3.2 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.7 1.4-3.1 3.1-3.1s3.1 1.4 3.1 3.1v2z" />
            </svg>
          </span>
          <input type="password" name="password" placeholder="Mật khẩu" required />
        </label>
        <button type="submit" className="portal-btn portal-btn-primary">
          {account.loginLabel}
        </button>
        <a href={account.registerUrl} className="portal-btn portal-btn-outline">
          {account.registerLabel}
        </a>
        <a href={account.forgotPasswordUrl} className="portal-forgot">
          {account.forgotLabel}
        </a>
      </form>
    </aside>
  );
}
