(() => {
  "use strict";

  const app = document.getElementById("app");
  const LIMITS = {
    name: 100, sport: 80, school: 120, division: 80, city: 100,
    bio: 1600, achievements: 1200, audience: 1200, statDate: 40,
    social: 800, deliverables: 1200, contact: 800
  };

  function node(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = content;
    return element;
  }

  function fail(message) {
    app.replaceChildren();
    const section = node("section", "error-state");
    const heading = node("h1", "", "This kit link could not be opened.");
    heading.tabIndex = -1;
    section.append(node("span", "eyebrow", "SPONSOR KIT"), heading);
    section.append(node("p", "lede", message));
    const link = node("a", "button button-dark", "Make a new kit");
    link.href = "../";
    section.append(link);
    app.append(section);
    heading.focus();
  }

  function parseKit() {
    const fragment = location.hash.slice(1);
    if (!fragment.startsWith("v1.") || fragment.length > 6000) {
      throw new Error("The link is missing, unsupported, or too long. Ask the athlete for a new link.");
    }
    const encoded = fragment.slice(3);
    if (!encoded || !/^[A-Za-z0-9_-]+$/.test(encoded)) {
      throw new Error("The link contains invalid data. Ask the athlete for a new link.");
    }
    const padded = encoded.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - encoded.length % 4) % 4);
    let payload;
    try {
      const bytes = Uint8Array.from(atob(padded), character => character.charCodeAt(0));
      payload = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    } catch {
      throw new Error("The link could not be decoded. Ask the athlete for a new link.");
    }
    if (!payload || typeof payload !== "object" || Array.isArray(payload) || payload.v !== 1 ||
        typeof payload.createdAt !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d/.test(payload.createdAt) ||
        !Number.isFinite(Date.parse(payload.createdAt)) ||
        Date.parse(payload.createdAt) > Date.now() + 5 * 60 * 1000 ||
        !payload.profile || typeof payload.profile !== "object" || Array.isArray(payload.profile)) {
      throw new Error("The link has an invalid format. Ask the athlete for a new link.");
    }
    const profile = {};
    for (const [field, max] of Object.entries(LIMITS)) {
      const value = payload.profile[field] ?? "";
      if (typeof value !== "string" || value.length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/.test(value)) {
        throw new Error("The link contains invalid profile details. Ask the athlete for a new link.");
      }
      profile[field] = value.trim();
    }
    if (!profile.name) throw new Error("This kit is missing the athlete's name. Ask for a new link.");
    return { profile, createdAt: payload.createdAt };
  }

  function detail(label, value) {
    if (!value) return null;
    const row = node("div", "detail-row");
    row.append(node("dt", "", label), node("dd", "", value));
    return row;
  }

  function section(label, title, value, note) {
    if (!value) return null;
    const block = node("section", "content-section");
    block.append(node("span", "eyebrow", label), node("h2", "", title));
    const paragraph = node("p", "body-copy", value);
    block.append(paragraph);
    if (note) block.append(node("p", "section-note", note));
    return block;
  }

  function socialSection(value) {
    if (!value) return null;
    const block = node("section", "content-section");
    block.append(node("span", "eyebrow", "CONNECT"), node("h2", "", "Find me online"));
    const list = node("div", "social-list");
    for (const line of value.split(/\r?\n/).map(item => item.trim()).filter(Boolean)) {
      const match = line.match(/https:\/\/[^\s]+/i);
      let url = null;
      if (match) {
        try {
          const parsed = new URL(match[0]);
          if (parsed.protocol === "https:" && parsed.hostname && !parsed.username && !parsed.password) url = parsed.href;
        } catch { /* Keep unrecognized entries as text. */ }
      }
      if (url) {
        const link = node("a", "social-link", new URL(url).hostname + " ↗");
        link.title = "Open " + url;
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer nofollow";
        list.append(link);
      } else {
        list.append(node("span", "social-text", line));
      }
    }
    block.append(list);
    return block;
  }

  function render(kit) {
    const { profile, createdAt } = kit;
    app.replaceChildren();
    const hero = node("section", "hero");
    const intro = node("div", "hero-intro");
    intro.append(node("span", "eyebrow", "ATHLETE SPONSOR KIT"), node("h1", "", profile.name));
    const descriptor = [profile.sport, profile.school].filter(Boolean).join(" · ");
    if (descriptor) intro.append(node("p", "hero-descriptor", descriptor));
    const edition = node("div", "edition");
    edition.append(node("span", "edition-label", "PROFILE SHARED"), node("time", "", new Date(createdAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })));
    hero.append(intro, edition);
    const banner = node("p", "verification-banner", "SELF-REPORTED PROFILE · Claims and audience figures have not been independently verified.");
    app.append(banner, hero);

    const info = node("section", "info-band");
    const details = node("dl", "details");
    for (const item of [
      detail("SPORT", profile.sport), detail("SCHOOL", profile.school),
      detail("DIVISION", profile.division), detail("LOCATION", profile.city)
    ]) if (item) details.append(item);
    if (details.childNodes.length) {
      info.append(details);
      app.append(info);
    }

    const grid = node("div", "content-grid");
    const main = node("div", "main-column");
    for (const block of [
      section("THE STORY", "Meet the athlete", profile.bio),
      section("THE RECORD", "Highlights & achievements", profile.achievements),
      section("THE COMMUNITY", "Audience & reach", profile.audience,
        profile.statDate ? "Audience figures self-reported as of " + profile.statDate + "." : null),
      section("PARTNERSHIP", "Ways to work together", profile.deliverables)
    ]) if (block) main.append(block);

    const side = node("aside", "side-column");
    const card = node("div", "contact-card");
    card.append(node("span", "eyebrow", "GET IN TOUCH"), node("h2", "", "Let's make something together."));
    if (profile.contact) card.append(node("p", "contact-copy", profile.contact));
    else card.append(node("p", "contact-copy", "Ask the athlete for contact details."));
    side.append(card);
    const social = socialSection(profile.social);
    if (social) side.append(social);
    if (!main.childElementCount) grid.classList.add("content-grid-empty");
    grid.append(main, side);
    app.append(grid);

    const disclaimer = node("div", "disclaimer");
    disclaimer.append(node("strong", "", "A note on this kit"), node("p", "", "This profile and its audience figures were supplied by the athlete. Local Lineup has not independently verified these claims. This link contains the kit data and can be shared by anyone who has it."));
    app.append(disclaimer);

    const actions = node("div", "actions");
    const print = node("button", "button button-dark", "Print or save as PDF");
    print.type = "button";
    print.addEventListener("click", () => window.print());
    actions.append(print);
    app.append(actions);
    document.title = profile.name + " · Sponsor kit · Local Lineup";
  }

  function openKit() {
    try { render(parseKit()); }
    catch (error) { fail(error instanceof Error ? error.message : "Ask the athlete for a new link."); }
  }
  window.addEventListener("hashchange", openKit);
  openKit();
})();
