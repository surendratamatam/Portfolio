(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;
  const $ = (selector, root = document) => root.querySelector(selector);
  const setText = (selector, value) => document.querySelectorAll(selector).forEach(el => el.textContent = value || "");
  setText("[data-profile='name']", data.profile.name);
  setText("[data-profile='shortName']", data.profile.shortName || data.profile.name);
  setText("[data-profile='role']", data.profile.role);
  setText("[data-profile='tagline']", data.profile.tagline);
  setText("[data-profile='summary']", data.profile.summary);
  document.title = `${data.profile.name} | ${data.profile.role}`;
  $("#year").textContent = new Date().getFullYear();

  const resume = $("#resumeLink");
  if (data.profile.resume) resume.href = data.profile.resume;
  else { resume.href = "#contact"; resume.addEventListener("click", e => { e.preventDefault(); alert("Add your resume PDF path in content.js to activate this link."); }); }

  $("#quickLinks").innerHTML = [
    `<a href="mailto:${data.profile.email}">Email ↗</a>`,
    `<a href="${data.profile.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>`,
    `<a href="${data.profile.github}" target="_blank" rel="noopener">GitHub ↗</a>`
  ].join("");
  $("#emailLink").href = `mailto:${data.profile.email}`;
  $("#linkedinLink").href = data.profile.linkedin;
  $("#githubLink").href = data.profile.github;

  $("#aboutDetails").innerHTML = [
    ["Location", data.profile.location], ["Email", data.profile.email], ["Phone", data.profile.phone], ...data.highlights
  ].map(([k,v]) => `<div class="detail-row"><span>${escapeHTML(k)}</span><strong>${escapeHTML(v)}</strong></div>`).join("");

  $("#skillsGrid").innerHTML = data.skills.map(group => `
    <article class="skill-card"><h3>${escapeHTML(group.title)}</h3><div class="tags">
      ${group.items.map(item => `<span class="tag">${escapeHTML(item)}</span>`).join("")}
    </div></article>`).join("");

  $("#experienceList").innerHTML = data.experience.map(job => `
    <article class="experience-item">
      <div class="experience-meta"><strong>${escapeHTML(job.company)}</strong><span>${escapeHTML(job.period)}</span>${job.location ? `<span> · ${escapeHTML(job.location)}</span>` : ""}</div>
      <div class="experience-content"><h3>${escapeHTML(job.role)}</h3><div class="role">${escapeHTML(job.summary)}</div>
      <ul>${job.bullets.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul></div>
    </article>`).join("");

  $("#projectsGrid").innerHTML = data.projects.map(project => `
    <article class="project-card"><span class="project-number">PROJECT / ${escapeHTML(project.number)}</span>
      <h3>${escapeHTML(project.title)}</h3><div class="project-subtitle">${escapeHTML(project.subtitle)}</div>
      <p>${escapeHTML(project.description)}</p><ul>${project.bullets.map(b => `<li>${escapeHTML(b)}</li>`).join("")}</ul>
      <div class="tags">${project.tags.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join("")}</div>
      ${project.link ? `<a class="project-link" href="${escapeAttr(project.link)}" target="_blank" rel="noopener">View project ↗</a>` : ""}
    </article>`).join("");

  $("#educationList").innerHTML = data.education.map(item => `
    <div class="education-item"><strong>${escapeHTML(item.qualification)}</strong><span>${escapeHTML(item.institution)}</span>
    <small>${escapeHTML(item.detail)}${item.detail && item.year ? " · " : ""}${escapeHTML(item.year)}</small></div>`).join("");
  $("#certificationList").innerHTML = data.certifications.map(item => `
    <div class="cert-item"><strong>${escapeHTML(item.name)}</strong><span>${[item.provider,item.date].filter(Boolean).map(escapeHTML).join(" · ")}</span>
    ${item.detail ? `<small>${escapeHTML(item.detail)}</small>` : ""}</div>`).join("");

  const toggle = $("#menuToggle"), nav = $("#mainNav");
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.textContent = isOpen ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); toggle.textContent = "☰";
  }));

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  }
  function escapeAttr(value) { return escapeHTML(value); }
})();