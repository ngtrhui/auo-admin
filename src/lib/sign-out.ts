import { signOut } from 'next-auth/react';

import { buildThemeCookie } from '@/lib/theme';

const LOGIN_PATH = '/login';

function isLoginUrl(url: string) {
  try {
    return new URL(url, window.location.origin).pathname === LOGIN_PATH;
  } catch {
    return false;
  }
}

/** Clears the session, then opens the login page in light mode. The current page keeps its theme until that navigation starts. */
export async function signOutToLogin() {
  const result = await signOut({ redirect: false, callbackUrl: LOGIN_PATH });
  const url = result?.url;

  if (!url || !isLoginUrl(url)) {
    throw new Error('Sign out did not redirect to login');
  }

  document.cookie = buildThemeCookie('light');
  window.location.assign(url);
}
