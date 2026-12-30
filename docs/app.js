(() => {
  const GRID = 20;
  const desktop = document.getElementById("desktop");
  const canvas = document.getElementById("grid-canvas");
  const ctx = canvas.getContext("2d");
  const wallpaper = document.getElementById("wallpaper");
  const wallCaption = document.getElementById("wall-caption");
  const editToggle = document.getElementById("edit-toggle");
  const modeDot = document.getElementById("mode-dot");
  const stageStatus = document.getElementById("stage-status");
  const gridReadout = document.getElementById("grid-readout");
  const clockEl = document.getElementById("clock");
  const clkTimeEl = document.getElementById("clk-time");
  const clkDateEl = document.getElementById("clk-date");
  const clkWidget = document.querySelector(".dw-clock");
  let showSeconds = false;

  const WALLPAPERS = [
    {
      title: "Alpine Dusk",
      bg: `url("data:image/svg+xml;utf8,${encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 600' preserveAspectRatio='xMidYMid slice'>
          <defs>
            <linearGradient id='sky' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stop-color='#0f1c38'/>
              <stop offset='50%' stop-color='#27426b'/>
              <stop offset='78%' stop-color='#b56b67'/>
              <stop offset='100%' stop-color='#e6a87c'/>
            </linearGradient>
          </defs>
          <rect width='1200' height='600' fill='url(#sky)'/>
          <circle cx='900' cy='210' r='44' fill='#ffe6c4' opacity='0.35'/>
          <path d='M0,430 L170,320 L310,395 L510,270 L700,375 L880,295 L1060,360 L1200,310 L1200,600 L0,600 Z' fill='#1c2b48'/>
          <path d='M0,480 L140,410 L290,465 L490,370 L680,455 L860,395 L1080,450 L1200,400 L1200,600 L0,600 Z' fill='#101829'/>
          <path d='M0,535 L230,490 L460,520 L740,470 L990,510 L1200,485 L1200,600 L0,600 Z' fill='#090d16'/>
        </svg>`
      )}")`,
    },
    {
      title: "Nordic Mist",
      bg: `url("data:image/svg+xml;utf8,${encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 600' preserveAspectRatio='xMidYMid slice'>
          <defs>
            <linearGradient id='sky' x1='0' y1='0' x2='1' y2='1'>
              <stop offset='0%' stop-color='#1d3540'/>
              <stop offset='55%' stop-color='#3d6870'/>
              <stop offset='100%' stop-color='#9cb9bc'/>
            </linearGradient>
          </defs>
          <rect width='1200' height='600' fill='url(#sky)'/>
          <path d='M0,380 Q240,280 480,350 T960,320 T1200,340 L1200,600 L0,600 Z' fill='#284852' opacity='0.85'/>
          <path d='M0,440 Q300,350 600,420 T1200,395 L1200,600 L0,600 Z' fill='#193138'/>
          <path d='M0,500 Q320,445 640,485 T1200,465 L1200,600 L0,600 Z' fill='#0e1e23'/>
        </svg>`
      )}")`,
    },
    {
      title: "Desert Ridge",
      bg: `url("data:image/svg+xml;utf8,${encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 600' preserveAspectRatio='xMidYMid slice'>
          <defs>
            <linearGradient id='sky' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stop-color='#2a1d32'/>
              <stop offset='45%' stop-color='#7d444d'/>
              <stop offset='100%' stop-color='#d98a5f'/>
            </linearGradient>
          </defs>
          <rect width='1200' height='600' fill='url(#sky)'/>
          <path d='M0,360 Q280,290 560,380 Q860,460 1200,330 L1200,600 L0,600 Z' fill='#8e4b3a'/>
          <path d='M0,435 Q360,360 720,445 Q980,505 1200,420 L1200,600 L0,600 Z' fill='#542a2c'/>
          <path d='M0,510 Q420,455 820,520 Q1050,555 1200,490 L1200,600 L0,600 Z' fill='#28141a'/>
        </svg>`
      )}")`,
    },
    {
      title: "Night Coast",
      bg: `url("data:image/svg+xml;utf8,${encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 600' preserveAspectRatio='xMidYMid slice'>
          <defs>
            <linearGradient id='sky' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stop-color='#050811'/>
              <stop offset='55%' stop-color='#0f1b33'/>
              <stop offset='100%' stop-color='#1e3457'/>
            </linearGradient>
          </defs>
          <rect width='1200' height='600' fill='url(#sky)'/>
          <circle cx='280' cy='140' r='34' fill='#dbeafe' opacity='0.85'/>
          <circle cx='280' cy='140' r='78' fill='#60a5fa' opacity='0.14'/>
          <rect y='390' width='1200' height='210' fill='#091326'/>
          <ellipse cx='280' cy='460' rx='120' ry='10' fill='#93c5fd' opacity='0.18'/>
          <ellipse cx='280' cy='495' rx='85' ry='6' fill='#93c5fd' opacity='0.14'/>
          <path d='M620,390 L760,315 L910,360 L1080,295 L1200,340 L1200,600 L620,600 Z' fill='#050912'/>
        </svg>`
      )}")`,
    },
  ];

  let wallIndex = 0;
  let editing = false;

  function setWallpaper(index) {
    wallIndex = (index + WALLPAPERS.length) % WALLPAPERS.length;
    const item = WALLPAPERS[wallIndex];
    wallpaper.style.backgroundImage = item.bg;
    wallCaption.textContent = `Wallpaper set: ${item.title}`;
  }

  function centeredGridMetrics(width, height, grid) {
    const cols = Math.floor(width / grid);
    const rows = Math.floor(height / grid);
    const offsetX = Math.floor((width - cols * grid) / 2);
    const offsetY = Math.floor((height - rows * grid) / 2);
    return { offsetX, offsetY, cols, rows };
  }

  function stageBounds() {
    const rect = desktop.getBoundingClientRect();
    return {
      width: Math.round(rect.width),
      height: Math.round(rect.height - 38),
    };
  }

  function drawGrid() {
    const { width, height } = stageBounds();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const { offsetX, offsetY, cols, rows } = centeredGridMetrics(width, height, GRID);
    gridReadout.textContent = `grid: ${cols}×${rows} · offset ${offsetX},${offsetY}px`;

    if (!editing) return;

    const styles = getComputedStyle(desktop);
    ctx.fillStyle = styles.getPropertyValue("--w-edit-backdrop").trim();
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = styles.getPropertyValue("--w-grid-line").trim();
    ctx.lineWidth = 1;
    const endX = offsetX + cols * GRID;
    const endY = offsetY + rows * GRID;

    ctx.beginPath();
    for (let c = 0; c <= cols; c++) {
      const x = offsetX + c * GRID + 0.5;
      ctx.moveTo(x, offsetY);
      ctx.lineTo(x, endY);
    }
    for (let r = 0; r <= rows; r++) {
      const y = offsetY + r * GRID + 0.5;
      ctx.moveTo(offsetX, y);
      ctx.lineTo(endX, y);
    }
    ctx.stroke();
  }

  function snapWidget(el, rawX, rawY) {
    const { width, height } = stageBounds();
    const { offsetX, offsetY, cols, rows } = centeredGridMetrics(width, height, GRID);
    const wCells = Math.max(1, Math.ceil(el.offsetWidth / GRID));
    const hCells = Math.max(1, Math.ceil(el.offsetHeight / GRID));
    const maxCol = Math.max(0, cols - wCells);
    const maxRow = Math.max(0, rows - hCells);

    const col = Math.max(0, Math.min(Math.round((rawX - offsetX) / GRID), maxCol));
    const row = Math.max(0, Math.min(Math.round((rawY - offsetY) / GRID), maxRow));

    el.style.left = `${offsetX + col * GRID}px`;
    el.style.top = `${offsetY + row * GRID}px`;
  }

  function alignAllWidgets() {
    document.querySelectorAll(".dw-widget").forEach((el) => {
      if (el.offsetWidth === 0) return;
      snapWidget(el, parseFloat(el.style.left) || 0, parseFloat(el.style.top) || 0);
    });
  }

  // Theme controls
  document.querySelectorAll(".theme-group .ctrl").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".theme-group .ctrl").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      desktop.setAttribute("data-theme", btn.dataset.theme);
      drawGrid();
    });
  });

  // Edit mode toggle
  editToggle.addEventListener("click", () => {
    editing = !editing;
    editToggle.classList.toggle("active", editing);
    editToggle.setAttribute("aria-pressed", String(editing));
    desktop.classList.toggle("editing", editing);
    modeDot.classList.toggle("editing", editing);
    stageStatus.innerHTML = editing
      ? "<strong>Edit Layout active</strong> — drag any widget to snap it onto the centered grid."
      : "Live preview — toggle <strong>Edit Layout</strong> to drag widgets on the centered 20px grid.";
    drawGrid();
  });

  // Wallpaper arrows
  document.getElementById("wall-prev").addEventListener("click", () => setWallpaper(wallIndex - 1));
  document.getElementById("wall-next").addEventListener("click", () => setWallpaper(wallIndex + 1));

  // Pointer dragging with centered snap-to-grid
  document.querySelectorAll(".dw-widget").forEach((el) => {
    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    el.addEventListener("pointerdown", (e) => {
      if (!editing || e.target.closest("button, a")) return;
      dragging = true;
      el.classList.add("dragging");
      el.setPointerCapture(e.pointerId);
      const wRect = el.getBoundingClientRect();
      offsetX = e.clientX - wRect.left;
      offsetY = e.clientY - wRect.top;
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dRect = desktop.getBoundingClientRect();
      snapWidget(el, e.clientX - dRect.left - offsetX, e.clientY - dRect.top - offsetY);
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("dragging");
    };
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
  });

  // Clock
  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    clockEl.textContent = `${hh}:${mm}`;
    if (clkTimeEl) {
      clkTimeEl.textContent = showSeconds ? `${hh}:${mm}:${ss}` : `${hh}:${mm}`;
    }
    if (clkDateEl) {
      clkDateEl.textContent = now.toLocaleDateString(undefined, {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    }
  }

  if (clkWidget) {
    clkWidget.addEventListener("dblclick", (e) => {
      if (editing) return;
      e.preventDefault();
      showSeconds = !showSeconds;
      updateClock();
    });
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return "—";
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  async function fetchJsonOrNull(url) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return null;
      const data = await res.json();
      return data && typeof data === "object" ? data : null;
    } catch (_err) {
      return null;
    }
  }

  function isSafeHttpsUrl(url) {
    try {
      const parsed = new URL(String(url || ""));
      if (parsed.protocol !== "https:") return false;
      const h = parsed.hostname.toLowerCase();
      return (
        h === "github.com" ||
        h === "chelitwo.github.io" ||
        h.endsWith(".githubusercontent.com")
      );
    } catch (_e) {
      return false;
    }
  }

  async function hydrateFromManifest() {
    try {
      const [appResult, catResult] = await Promise.allSettled([
        fetchJsonOrNull("./app_manifest.json"),
        fetchJsonOrNull("./catalog_manifest.json"),
      ]);
      const appManifest = appResult.status === "fulfilled" ? appResult.value : null;
      const catalogManifest = catResult.status === "fulfilled" ? catResult.value : null;

      if (!appManifest && !catalogManifest) return;

      const verEl = document.getElementById("app-version");
      if (verEl && appManifest && appManifest.version) {
        verEl.textContent = `v${appManifest.version}`;
      }

      const btnInst = document.getElementById("btn-installer");
      const szInst = document.getElementById("sz-installer");
      if (appManifest && appManifest.installer && isSafeHttpsUrl(appManifest.installer.url)) {
        if (btnInst) {
          btnInst.href = appManifest.installer.url;
          btnInst.rel = "noopener noreferrer";
        }
        if (szInst) szInst.textContent = formatBytes(appManifest.installer.size);
      }

      const btnPort = document.getElementById("btn-portable");
      const szPort = document.getElementById("sz-portable");
      if (appManifest && appManifest.app && isSafeHttpsUrl(appManifest.app.url)) {
        if (btnPort) {
          btnPort.href = appManifest.app.url;
          btnPort.rel = "noopener noreferrer";
        }
        if (szPort) szPort.textContent = formatBytes(appManifest.app.size);
      }

      const tbody = document.getElementById("spec-tbody");
      if (tbody) {
        const rows = [];
        if (appManifest && appManifest.installer && isSafeHttpsUrl(appManifest.installer.url)) {
          rows.push({
            file: appManifest.installer.filename,
            desc: "Onefile Windows installer (no admin required)",
            size: formatBytes(appManifest.installer.size),
            url: appManifest.installer.url,
          });
        }
        if (appManifest && appManifest.app && isSafeHttpsUrl(appManifest.app.url)) {
          rows.push({
            file: appManifest.app.filename,
            desc: "Portable standalone bundle + all bundled widgets",
            size: formatBytes(appManifest.app.size),
            url: appManifest.app.url,
          });
        }
        const plugins = catalogManifest && catalogManifest.plugins;
        if (plugins && typeof plugins === "object") {
          Object.keys(plugins).sort().forEach((name) => {
            const p = plugins[name];
            if (!p || !isSafeHttpsUrl(p.url)) return;
            rows.push({
              file: p.filename,
              desc: p.description || `${name} core plugin`,
              size: formatBytes(p.size),
              url: p.url,
            });
          });
        }
        const widgets = catalogManifest && catalogManifest.widgets;
        if (widgets && typeof widgets === "object") {
          Object.keys(widgets).sort().forEach((name) => {
            const w = widgets[name];
            if (!w || !isSafeHttpsUrl(w.url)) return;
            rows.push({
              file: w.filename,
              desc: w.description || `${name} widget`,
              size: formatBytes(w.size),
              url: w.url,
            });
          });
        }

        if (rows.length > 0) {
          tbody.innerHTML = "";
          rows.forEach((r) => {
            const tr = document.createElement("tr");
            const tdFile = document.createElement("td");
            const code = document.createElement("code");
            code.textContent = r.file;
            tdFile.appendChild(code);

            const tdDesc = document.createElement("td");
            tdDesc.textContent = r.desc;

            const tdSize = document.createElement("td");
            tdSize.textContent = r.size;

            const tdLink = document.createElement("td");
            const a = document.createElement("a");
            a.href = r.url;
            a.rel = "noopener noreferrer";
            a.textContent = "Get";
            tdLink.appendChild(a);

            tr.append(tdFile, tdDesc, tdSize, tdLink);
            tbody.appendChild(tr);
          });
        }
      }
    } catch (_err) {
      // Keep static fallback when opened offline or via file://
    }
  }

  window.addEventListener("resize", () => {
    alignAllWidgets();
    drawGrid();
  });

  setWallpaper(0);
  updateClock();
  setInterval(updateClock, 1000);
  alignAllWidgets();
  drawGrid();
  hydrateFromManifest();
})();
