const APP_NAV_ITEMS = [
  { key: "overview", label: "Overview", icon: "📊", href: "/overview/", badge: "" },
  { key: "customers", label: "Customers & CRM", icon: "👥", href: "/customers/", badge: "" },
  { key: "inbox", label: "Unified Inbox", icon: "💬", href: "/inbox/", badge: "12" },
  { key: "appointments", label: "Appointments", icon: "📅", href: "/appointments/", badge: "" },
  { key: "ai-receptionist", label: "AI Receptionist", icon: "🤖", href: "/ai-receptionist/", badge: "" },
  { key: "marketing", label: "Marketing & SEO", icon: "📣", href: "/marketing/", badge: "" },
  { key: "loyalty", label: "Loyalty & Rewards", icon: "🎁", href: "/loyalty/", badge: "" },
  { key: "reviews", label: "Reviews", icon: "⭐", href: "/reviews/", badge: "" },
  { key: "automation", label: "Automation", icon: "⚡", href: "/automation/", badge: "" },
  { key: "analytics", label: "Analytics", icon: "📈", href: "/analytics/", badge: "" },
  { key: "integrations", label: "Integrations", icon: "🔌", href: "/integrations/", badge: "" },
  { key: "settings", label: "Settings & Billing", icon: "⚙️", href: "/settings/", badge: "" }
];

function renderAppShell(activeKey, pageTitle, pageSubtitle, topbarActionHtml = "") {
  const sidebarEl = document.getElementById("sidebar-mount");
  const topbarEl = document.getElementById("topbar-mount");

  if (sidebarEl) {
    const linksHtml = APP_NAV_ITEMS.map((item) => {
      const isActive = item.key === activeKey ? "active" : "";
      const badgeHtml = item.badge ? `<span class="badge-count">${item.badge}</span>` : "";
      return `
        <a class="nav-link ${isActive}" href="${item.href}">
          <span class="nav-left"><span>${item.icon}</span><span>${item.label}</span></span>
          ${badgeHtml}
        </a>
      `;
    }).join("");

    sidebarEl.innerHTML = `
      <div class="sidebar-logo">
        <span class="name">CustomerHub AI</span>
        <span class="sub">Grow. Serve. Retain.</span>
      </div>
      <nav class="nav-menu" aria-label="Main Navigation">
        ${linksHtml}
      </nav>
      <div class="sidebar-plan-card">
        <div class="plan-tag">Pro Plan</div>
        <div class="plan-price">$299/month</div>
        <a href="/settings/"><button class="btn-upgrade" type="button">Upgrade Plan</button></a>
      </div>
    `;
  }

  if (topbarEl) {
    topbarEl.innerHTML = `
      <div class="page-title">
        <h1>${pageTitle}</h1>
        <p>${pageSubtitle}</p>
      </div>
      <div class="topbar-right">
        ${topbarActionHtml}
        <select class="pill-select" aria-label="Date Range">
          <option>Last 30 Days</option>
          <option>Last 7 Days</option>
          <option>This Month</option>
        </select>
        <div class="user-chip">
          <span class="avatar-dot">JS</span>
          <span>Ahmed Business Co.</span>
        </div>
      </div>
    `;
  }
}