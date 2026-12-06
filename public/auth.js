(function (global) {
  'use strict';

  const AUTH_ROUTES = new Set([
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password',
    '/verify-email',
    '/employee/login',
    '/employee/forgot-password',
    '/admin/login'
  ]);

  const ROLE_DASHBOARDS = {
    customer: '/customer/dashboard',
    employee: '/employee/dashboard',
    admin: '/admin/dashboard'
  };

  let accessToken = sessionStorage.getItem('gf_access_token') || null;
  let currentUser = (() => {
    try { return JSON.parse(sessionStorage.getItem('gf_user') || 'null'); } catch { return null; }
  })();

  function setSession(token, user) {
    accessToken = token;
    currentUser = user;
    if (token && user) {
      sessionStorage.setItem('gf_access_token', token);
      sessionStorage.setItem('gf_user', JSON.stringify(user));
    } else {
      sessionStorage.removeItem('gf_access_token');
      sessionStorage.removeItem('gf_user');
    }
  }

  function navigate(path) {
    if (window.location.pathname + window.location.search !== path) {
      window.history.pushState({}, '', path);
    }
    window.dispatchEvent(new CustomEvent('goodfind:navigate', { detail: { path } }));
  }

  async function api(url, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
    const res = await fetch(url, { ...options, headers, credentials: 'include' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || 'Request failed');
      err.status = res.status;
      err.code = data.code;
      throw err;
    }
    return data;
  }

  async function restoreSession() {
    if (accessToken && currentUser) return currentUser;
    try {
      const data = await api('/api/auth/refresh', { method: 'POST' });
      setSession(data.accessToken, data.user);
      return data.user;
    } catch {
      setSession(null, null);
      return null;
    }
  }

  async function logout(redirectTo = '/login') {
    try { await api('/api/auth/logout', { method: 'POST' }); } catch {}
    setSession(null, null);
    navigate(redirectTo);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showAlert(container, type, message) {
    const el = container.querySelector('[data-auth-alert]');
    if (!el) return;
    el.innerHTML = message ? `<div class="gf-alert gf-alert--${type}">${escapeHtml(message)}</div>` : '';
  }

  function shell(title, subtitle, bodyHtml, { badge = 'Customer', isAdmin = false, wide = false, footerHtml = '' } = {}) {
    return `
      <main class="gf-auth-shell">
        <section class="gf-auth-card ${wide ? 'gf-auth-card--wide' : ''}">
          <div class="gf-auth-brand">
            <a href="/" class="gf-auth-logo" data-gf-link="/">Goodfind</a>
            <span class="gf-auth-badge ${isAdmin ? 'gf-auth-badge--admin' : ''}">${escapeHtml(badge)}</span>
          </div>
          <h1 class="gf-auth-title">${escapeHtml(title)}</h1>
          <p class="gf-auth-subtitle">${escapeHtml(subtitle)}</p>
          <div data-auth-alert></div>
          ${bodyHtml}
          ${footerHtml ? `<div class="gf-auth-footer">${footerHtml}</div>` : ''}
        </section>
      </main>
    `;
  }

  function bindInternalLinks(root) {
    root.querySelectorAll('[data-gf-link]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(el.getAttribute('data-gf-link'));
      });
    });
  }

  function renderCustomerLogin(root) {
    root.innerHTML = shell(
      'Sign in to Goodfind',
      'Buy and sell pre-loved pieces with verified buyers and sellers.',
      `
        <form class="gf-auth-form" id="gf-customer-login-form">
          <div class="gf-field"><label for="login-email">Email</label><input id="login-email" name="email" type="email" autocomplete="email" required placeholder="you@example.com"></div>
          <div class="gf-field"><label for="login-password">Password</label><input id="login-password" name="password" type="password" autocomplete="current-password" required placeholder="Enter your password"></div>
          <div class="gf-auth-row">
            <label class="gf-checkbox"><input type="checkbox" name="rememberMe" id="login-remember"><span>Remember Me</span></label>
            <button type="button" class="gf-link-btn" data-gf-link="/forgot-password">Forgot Password</button>
          </div>
          <button type="submit" class="gf-btn gf-btn--primary">Sign In</button>
          <button type="button" class="gf-btn gf-btn--secondary" data-gf-link="/register">Create Account</button>
        </form>
      `,
      {
        badge: 'Customer',
        footerHtml: `<span>Staff member? <button type="button" class="gf-link-btn" data-gf-link="/employee/login">Employee Login</button></span><button type="button" class="gf-link-btn" data-gf-link="/admin/login">Admin Login</button>`
      }
    );

    bindInternalLinks(root);
    const form = root.querySelector('#gf-customer-login-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      showAlert(root, 'error', '');
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      try {
        const data = await api('/api/auth/customer/login', {
          method: 'POST',
          body: JSON.stringify({ email: form.email.value, password: form.password.value, rememberMe: form.rememberMe.checked })
        });
        setSession(data.accessToken, data.user);
        navigate(data.redirectTo || ROLE_DASHBOARDS.customer);
      } catch (err) {
        if (err.code === 'EMAIL_NOT_VERIFIED') {
          showAlert(root, 'error', `${err.message} Open /verify-email to resend your verification link.`);
        } else {
          showAlert(root, 'error', err.message);
        }
      } finally {
        btn.disabled = false;
      }
    });
  }

  function renderCustomerRegister(root) {
    root.innerHTML = shell(
      'Create your account',
      'Join Goodfind to list items, negotiate offers, and shop pre-loved goods.',
      `
        <form class="gf-auth-form" id="gf-register-form">
          <div class="gf-auth-grid">
            <div class="gf-field"><label for="reg-first">First Name</label><input id="reg-first" name="firstName" type="text" required></div>
            <div class="gf-field"><label for="reg-last">Last Name</label><input id="reg-last" name="lastName" type="text" required></div>
          </div>
          <div class="gf-field"><label for="reg-email">Email</label><input id="reg-email" name="email" type="email" autocomplete="email" required></div>
          <div class="gf-field"><label for="reg-phone">Phone Number</label><input id="reg-phone" name="phoneNumber" type="tel" autocomplete="tel" required></div>
          <div class="gf-field"><label for="reg-address">Address</label><input id="reg-address" name="address" type="text" autocomplete="street-address" required></div>
          <div class="gf-auth-grid">
            <div class="gf-field"><label for="reg-pass">Password</label><input id="reg-pass" name="password" type="password" autocomplete="new-password" required minlength="8"></div>
            <div class="gf-field"><label for="reg-confirm">Confirm Password</label><input id="reg-confirm" name="confirmPassword" type="password" autocomplete="new-password" required minlength="8"></div>
          </div>
          <button type="submit" class="gf-btn gf-btn--primary">Create Account</button>
          <button type="button" class="gf-btn gf-btn--secondary" data-gf-link="/login">Back to Sign In</button>
        </form>
      `,
      { badge: 'Customer', wide: true }
    );

    bindInternalLinks(root);
    const form = root.querySelector('#gf-register-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      showAlert(root, 'error', '');
      if (form.password.value !== form.confirmPassword.value) return showAlert(root, 'error', 'Passwords do not match.');
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      try {
        const data = await api('/api/auth/customer/register', {
          method: 'POST',
          body: JSON.stringify({
            firstName: form.firstName.value, lastName: form.lastName.value, email: form.email.value,
            phoneNumber: form.phoneNumber.value, address: form.address.value,
            password: form.password.value, confirmPassword: form.confirmPassword.value
          })
        });
        showAlert(root, 'success', data.message);
        form.reset();
      } catch (err) {
        showAlert(root, 'error', err.message);
      } finally {
        btn.disabled = false;
      }
    });
  }

  function renderCustomerForgotPassword(root) {
    root.innerHTML = shell(
      'Forgot password',
      'Enter your account email and we will send a password reset link.',
      `
        <form class="gf-auth-form" id="gf-forgot-form">
          <div class="gf-field"><label for="forgot-email">Email</label><input id="forgot-email" name="email" type="email" required></div>
          <button type="submit" class="gf-btn gf-btn--primary">Send Reset Link</button>
          <button type="button" class="gf-btn gf-btn--secondary" data-gf-link="/login">Back to Sign In</button>
        </form>
      `,
      { badge: 'Customer' }
    );

    bindInternalLinks(root);
    const form = root.querySelector('#gf-forgot-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      try {
        const data = await api('/api/auth/customer/forgot-password', { method: 'POST', body: JSON.stringify({ email: form.email.value }) });
        showAlert(root, 'success', data.message);
      } catch (err) {
        showAlert(root, 'error', err.message);
      } finally {
        btn.disabled = false;
      }
    });
  }

  function renderResetPassword(root) {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token') || '';
    const scope = params.get('scope') === 'employee' ? 'employee' : 'customer';

    root.innerHTML = shell(
      'Reset password',
      'Choose a strong new password for your Goodfind account.',
      `
        <form class="gf-auth-form" id="gf-reset-form">
          <div class="gf-field"><label for="reset-pass">New Password</label><input id="reset-pass" name="password" type="password" required minlength="8"></div>
          <div class="gf-field"><label for="reset-confirm">Confirm Password</label><input id="reset-confirm" name="confirmPassword" type="password" required minlength="8"></div>
          <button type="submit" class="gf-btn gf-btn--primary">Update Password</button>
          <button type="button" class="gf-btn gf-btn--secondary" data-gf-link="${scope === 'employee' ? '/employee/login' : '/login'}">Return to Login</button>
        </form>
      `,
      { badge: scope === 'employee' ? 'Employee' : 'Customer' }
    );

    bindInternalLinks(root);
    if (!token) showAlert(root, 'error', 'Missing password reset token.');

    const form = root.querySelector('#gf-reset-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.password.value !== form.confirmPassword.value) return showAlert(root, 'error', 'Passwords do not match.');
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      try {
        const data = await api('/api/auth/reset-password', {
          method: 'POST',
          body: JSON.stringify({ token, scope, password: form.password.value, confirmPassword: form.confirmPassword.value })
        });
        showAlert(root, 'success', data.message);
        form.reset();
      } catch (err) {
        showAlert(root, 'error', err.message);
      } finally {
        btn.disabled = false;
      }
    });
  }

  async function renderVerifyEmail(root) {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    root.innerHTML = shell(
      'Email verification',
      'Confirm your email address to activate your Goodfind customer account.',
      `
        <form class="gf-auth-form" id="gf-resend-verify-form">
          <div class="gf-field"><label for="verify-email-input">Need a new verification link?</label><input id="verify-email-input" name="email" type="email" required placeholder="you@example.com"></div>
          <button type="submit" class="gf-btn gf-btn--secondary">Resend Verification Email</button>
          <button type="button" class="gf-btn gf-btn--primary" data-gf-link="/login">Go to Sign In</button>
        </form>
      `,
      { badge: 'Customer' }
    );

    bindInternalLinks(root);
    if (token) {
      try {
        const data = await api('/api/auth/customer/verify-email', { method: 'POST', body: JSON.stringify({ token }) });
        showAlert(root, 'success', data.message);
      } catch (err) {
        showAlert(root, 'error', err.message);
      }
    }

    const form = root.querySelector('#gf-resend-verify-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      try {
        const data = await api('/api/auth/customer/resend-verification', { method: 'POST', body: JSON.stringify({ email: form.email.value }) });
        showAlert(root, 'success', data.message);
      } catch (err) {
        showAlert(root, 'error', err.message);
      } finally {
        btn.disabled = false;
      }
    });
  }

  function renderEmployeeLogin(root) {
    let mfaChallengeToken = null;
    root.innerHTML = shell(
      'Employee Portal',
      'Sign in with your assigned Employee ID and Goodfind credentials.',
      `
        <form class="gf-auth-form" id="gf-employee-login-form">
          <div class="gf-field"><label for="emp-id">Employee ID</label><input id="emp-id" name="employeeId" type="text" required placeholder="e.g. EMP-1001"></div>
          <div class="gf-field"><label for="emp-email">Email</label><input id="emp-email" name="email" type="email" autocomplete="email" required></div>
          <div class="gf-field"><label for="emp-pass">Password</label><input id="emp-pass" name="password" type="password" autocomplete="current-password" required></div>
          <div class="gf-field" id="emp-2fa-wrap" style="display:none;"><label for="emp-totp">Two-Factor Code</label><input id="emp-totp" name="totpCode" type="text" inputmode="numeric" maxlength="8"></div>
          <div class="gf-auth-row"><span></span><button type="button" class="gf-link-btn" data-gf-link="/employee/forgot-password">Forgot Password</button></div>
          <button type="submit" class="gf-btn gf-btn--primary">Sign In to Workspace</button>
        </form>
      `,
      {
        badge: 'Employee',
        footerHtml: `<button type="button" class="gf-link-btn" data-gf-link="/login">Customer Sign In</button><button type="button" class="gf-link-btn" data-gf-link="/admin/login">Admin Portal</button>`
      }
    );

    bindInternalLinks(root);
    const form = root.querySelector('#gf-employee-login-form');
    const twoFactorWrap = root.querySelector('#emp-2fa-wrap');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      showAlert(root, 'error', '');
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      try {
        if (mfaChallengeToken) {
          const data = await api('/api/auth/employee/verify-2fa', {
            method: 'POST',
            body: JSON.stringify({ challengeToken: mfaChallengeToken, totpCode: form.totpCode.value })
          });
          setSession(data.accessToken, data.user);
          return navigate(data.redirectTo || ROLE_DASHBOARDS.employee);
        }

        const data = await api('/api/auth/employee/login', {
          method: 'POST',
          body: JSON.stringify({ employeeId: form.employeeId.value, email: form.email.value, password: form.password.value })
        });

        if (data.requiresTwoFactor) {
          mfaChallengeToken = data.challengeToken;
          twoFactorWrap.style.display = 'flex';
          form.totpCode.required = true;
          form.totpCode.focus();
          showAlert(root, 'success', 'Enter the 6-digit code from your authenticator app.');
          return;
        }

        setSession(data.accessToken, data.user);
        navigate(data.redirectTo || ROLE_DASHBOARDS.employee);
      } catch (err) {
        showAlert(root, 'error', err.message);
      } finally {
        btn.disabled = false;
      }
    });
  }

  function renderEmployeeForgotPassword(root) {
    root.innerHTML = shell(
      'Employee password recovery',
      'Verify both your Employee ID and work email to receive reset instructions.',
      `
        <form class="gf-auth-form" id="gf-emp-forgot-form">
          <div class="gf-field"><label for="emp-forgot-id">Employee ID</label><input id="emp-forgot-id" name="employeeId" type="text" required></div>
          <div class="gf-field"><label for="emp-forgot-email">Work Email</label><input id="emp-forgot-email" name="email" type="email" required></div>
          <button type="submit" class="gf-btn gf-btn--primary">Request Reset Link</button>
          <button type="button" class="gf-btn gf-btn--secondary" data-gf-link="/employee/login">Back to Employee Login</button>
        </form>
      `,
      { badge: 'Employee' }
    );

    bindInternalLinks(root);
    const form = root.querySelector('#gf-emp-forgot-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      try {
        const data = await api('/api/auth/employee/forgot-password', {
          method: 'POST',
          body: JSON.stringify({ employeeId: form.employeeId.value, email: form.email.value })
        });
        showAlert(root, 'success', data.message);
      } catch (err) {
        showAlert(root, 'error', err.message);
      } finally {
        btn.disabled = false;
      }
    });
  }

  function renderAdminLogin(root) {
    root.innerHTML = shell(
      'Administrator Access',
      'Restricted portal. All login attempts are audited and rate-limited.',
      `
        <form class="gf-auth-form" id="gf-admin-login-form">
          <div class="gf-field"><label for="admin-email">Administrator Email</label><input id="admin-email" name="email" type="email" autocomplete="username" required></div>
          <div class="gf-field"><label for="admin-pass">Password</label><input id="admin-pass" name="password" type="password" autocomplete="current-password" required></div>
          <div class="gf-field"><label for="admin-code">Security Verification Code / 2FA</label><input id="admin-code" name="securityCode" type="password" autocomplete="one-time-code" required></div>
          <button type="submit" class="gf-btn gf-btn--primary">Authenticate as Admin</button>
        </form>
      `,
      {
        badge: 'Admin Only',
        isAdmin: true,
        footerHtml: `<button type="button" class="gf-link-btn" data-gf-link="/login">Customer Sign In</button><button type="button" class="gf-link-btn" data-gf-link="/employee/login">Employee Portal</button>`
      }
    );

    bindInternalLinks(root);
    const form = root.querySelector('#gf-admin-login-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      showAlert(root, 'error', '');
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      try {
        const data = await api('/api/auth/admin/login', {
          method: 'POST',
          body: JSON.stringify({ email: form.email.value, password: form.password.value, securityCode: form.securityCode.value })
        });
        setSession(data.accessToken, data.user);
        navigate(data.redirectTo || ROLE_DASHBOARDS.admin);
      } catch (err) {
        showAlert(root, 'error', err.message);
      } finally {
        btn.disabled = false;
      }
    });
  }

  function isAuthRoute(pathname = window.location.pathname) { return AUTH_ROUTES.has(pathname); }

  function renderRoute(pathname = window.location.pathname, mountEl = document.getElementById('app')) {
    if (!mountEl) return false;
    switch (pathname) {
      case '/login': renderCustomerLogin(mountEl); return true;
      case '/register': renderCustomerRegister(mountEl); return true;
      case '/forgot-password': renderCustomerForgotPassword(mountEl); return true;
      case '/reset-password': renderResetPassword(mountEl); return true;
      case '/verify-email': renderVerifyEmail(mountEl); return true;
      case '/employee/login': renderEmployeeLogin(mountEl); return true;
      case '/employee/forgot-password': renderEmployeeForgotPassword(mountEl); return true;
      case '/admin/login': renderAdminLogin(mountEl); return true;
      default: return false;
    }
  }

  async function requireAuth(requiredRole) {
    const user = await restoreSession();
    if (!user) {
      navigate(requiredRole === 'admin' ? '/admin/login' : requiredRole === 'employee' ? '/employee/login' : '/login');
      return null;
    }
    if (requiredRole && user.role !== requiredRole) {
      navigate(ROLE_DASHBOARDS[user.role] || '/login');
      return null;
    }
    return user;
  }

  global.GoodfindAuth = {
    isAuthRoute, renderRoute, requireAuth, restoreSession, logout, navigate, api,
    getUser: () => currentUser,
    getToken: () => accessToken
  };
})(window);