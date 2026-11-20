/* =========================================================
   NetCalc — CIDR calculator & VLSM planner
   Vanilla JS, no dependency. All computations are local.
   ========================================================= */

(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const storeKey = "jd-lang";
  const state = { lang: "fr" };

  /* ---------- tiny i18n ---------- */

  const I18N = {
    fr: {
      "meta.title": "NetCalc — Calculateur CIDR & planificateur VLSM | DANDOU Jenovi",
      "nav.back": "Portfolio",
      "nav.home": "JD — ~/labs/netcalc$ — Retour au portfolio",
      "hero.kicker": "outil réseau autonome",
      "hero.lead": "Calculs IPv4 fiables et plan d’adressage VLSM, directement dans le navigateur. Zéro dépendance, zéro serveur : idéal pour préparer un lab ou un déploiement.",
      "hero.tag2": "Masques",
      "hero.tag3": "0 dépendance",
      "tabs.calc": "Calculateur CIDR",
      "tabs.vlsm": "Planificateur VLSM",
      "tabs.convert": "Convertisseur",
      "calc.input": "Adresse IP / préfixe",
      "calc.placeholder": "192.168.10.42/24",
      "calc.clear": "Effacer",
      "calc.examples": "Exemples :",
      "calc.error": "Adresse invalide. Format attendu : a.b.c.d/0-32.",
      "calc.network": "Adresse réseau",
      "calc.broadcast": "Broadcast",
      "calc.mask": "Masque de sous-réseau",
      "calc.wildcard": "Masque générique",
      "calc.range": "Plage utilisable",
      "calc.hosts": "Hôtes utilisables",
      "calc.total": "Adresses totales",
      "calc.type": "Type d’adresse",
      "calc.prefix": "Préfixe",
      "calc.bits.network": "bits réseau",
      "calc.bits.host": "bits hôte",
      "calc.binary.ip": "Adresse",
      "calc.binary.mask": "Masque",
      "calc.copy": "Copier le rapport",
      "calc.copied": "Rapport CIDR copié",
      "calc.copyfail": "Copie impossible : sélectionnez le texte manuellement",
      "calc.note31": "Lien point à point (/31, RFC 3021) : les deux adresses sont utilisables.",
      "calc.note32": "Adresse unique (/32) : pas d’adresse réseau ni de broadcast.",
      "type.private": "Adresse privée (RFC 1918)",
      "type.public": "Adresse publique",
      "type.loopback": "Bouclage (localhost)",
      "type.linklocal": "Lien local (APIPA)",
      "type.cgnat": "Partagée opérateur (CGNAT)",
      "type.multicast": "Multicast",
      "type.reserved": "Réservée / expérimentale",
      "type.thisnet": "Ce réseau (0.0.0.0/8)",
      "type.broadcast": "Broadcast limité",
      "type.documentation": "Documentation (RFC 5737)",
      "vlsm.base": "Réseau de base",
      "vlsm.add": "+ Ajouter un sous-réseau",
      "vlsm.preset": "Exemple PME /22",
      "vlsm.reset": "Réinitialiser",
      "vlsm.name": "Nom du sous-réseau",
      "vlsm.hosts": "Hôtes requis",
      "vlsm.rowName": "ex. Comptabilité",
      "vlsm.delete": "Supprimer ce sous-réseau",
      "vlsm.summary.base": "Réseau de base",
      "vlsm.summary.capacity": "Capacité totale",
      "vlsm.summary.used": "Adresses allouées",
      "vlsm.summary.free": "Adresses restantes",
      "vlsm.summary.rate": "Taux d’occupation",
      "vlsm.table.name": "Sous-réseau",
      "vlsm.table.need": "Hôtes demandés",
      "vlsm.table.cidr": "CIDR",
      "vlsm.table.mask": "Masque",
      "vlsm.table.network": "Adresse réseau",
      "vlsm.table.range": "Plage utilisable",
      "vlsm.table.broadcast": "Broadcast",
      "vlsm.table.capacity": "Capacité",
      "vlsm.table.loss": "Perte",
      "vlsm.copy": "Copier le plan (CSV)",
      "vlsm.copied": "Plan VLSM copié en CSV",
      "vlsm.err.base": "Réseau de base invalide. Format attendu : a.b.c.d/8-30.",
      "vlsm.err.small": "Le réseau de base doit être au maximum un /30.",
      "vlsm.err.hosts": "Nombre d’hôtes invalide pour « {name} » (entier entre 1 et {max}).",
      "vlsm.err.toobig": "« {name} » demande plus d’adresses que le réseau de base.",
      "vlsm.err.overflow": "Espace insuffisant : « {name} » ne rentre plus dans le réseau de base.",
      "vlsm.err.empty": "Ajoutez au moins un sous-réseau avec un nombre d’hôtes.",
      "vlsm.note.normalized": "Réseau ramené à son adresse de base : {cidr}.",
      "vlsm.note.empty": "Aucun sous-réseau défini pour le moment.",
      "conv.mask.input": "Masque ou préfixe",
      "conv.mask.placeholder": "255.255.255.0 ou /24",
      "conv.invalid": "Valeur invalide.",
      "conv.mask.cidr": "Préfixe CIDR",
      "conv.mask.mask": "Masque décimal",
      "conv.mask.wildcard": "Masque générique",
      "conv.mask.binary": "Binaire",
      "conv.ip.input": "Adresse IPv4",
      "conv.ip.decimal": "Entier 32 bits",
      "conv.ip.hex": "Hexadécimal",
      "conv.ip.binary": "Binaire",
      "conv.note": "Tous les calculs sont effectués localement dans votre navigateur. Aucune donnée n’est envoyée.",
      "footer.note": "Outil autonome — aucun serveur, aucune dépendance.",
      "footer.back": "Retour à la fiche projet",
      "footer.built": "développé par DANDOU Jenovi",
      "footer.tech": "HTML · CSS · JavaScript vanilla",
      "a11y.tabs": "Outils NetCalc"
    },
    en: {
      "meta.title": "NetCalc — CIDR calculator & VLSM planner | DANDOU Jenovi",
      "nav.back": "Portfolio",
      "nav.home": "JD — ~/labs/netcalc$ — Back to the portfolio",
      "hero.kicker": "standalone network tool",
      "hero.lead": "Reliable IPv4 maths and VLSM addressing plans, right in the browser. No dependency, no server: perfect to prepare a lab or a deployment.",
      "hero.tag2": "Masks",
      "hero.tag3": "0 dependencies",
      "tabs.calc": "CIDR calculator",
      "tabs.vlsm": "VLSM planner",
      "tabs.convert": "Converter",
      "calc.input": "IP address / prefix",
      "calc.placeholder": "192.168.10.42/24",
      "calc.clear": "Clear",
      "calc.examples": "Examples:",
      "calc.error": "Invalid address. Expected format: a.b.c.d/0-32.",
      "calc.network": "Network address",
      "calc.broadcast": "Broadcast",
      "calc.mask": "Subnet mask",
      "calc.wildcard": "Wildcard mask",
      "calc.range": "Usable range",
      "calc.hosts": "Usable hosts",
      "calc.total": "Total addresses",
      "calc.type": "Address type",
      "calc.prefix": "Prefix",
      "calc.bits.network": "network bits",
      "calc.bits.host": "host bits",
      "calc.binary.ip": "Address",
      "calc.binary.mask": "Mask",
      "calc.copy": "Copy report",
      "calc.copied": "CIDR report copied",
      "calc.copyfail": "Copy failed: select the text manually",
      "calc.note31": "Point-to-point link (/31, RFC 3021): both addresses are usable.",
      "calc.note32": "Single address (/32): no network or broadcast address.",
      "type.private": "Private address (RFC 1918)",
      "type.public": "Public address",
      "type.loopback": "Loopback (localhost)",
      "type.linklocal": "Link-local (APIPA)",
      "type.cgnat": "Carrier-grade NAT",
      "type.multicast": "Multicast",
      "type.reserved": "Reserved / experimental",
      "type.thisnet": "This network (0.0.0.0/8)",
      "type.broadcast": "Limited broadcast",
      "type.documentation": "Documentation (RFC 5737)",
      "vlsm.base": "Base network",
      "vlsm.add": "+ Add a subnet",
      "vlsm.preset": "SME example /22",
      "vlsm.reset": "Reset",
      "vlsm.name": "Subnet name",
      "vlsm.hosts": "Required hosts",
      "vlsm.rowName": "e.g. Accounting",
      "vlsm.delete": "Delete this subnet",
      "vlsm.summary.base": "Base network",
      "vlsm.summary.capacity": "Total capacity",
      "vlsm.summary.used": "Allocated addresses",
      "vlsm.summary.free": "Remaining addresses",
      "vlsm.summary.rate": "Occupancy",
      "vlsm.table.name": "Subnet",
      "vlsm.table.need": "Requested hosts",
      "vlsm.table.cidr": "CIDR",
      "vlsm.table.mask": "Mask",
      "vlsm.table.network": "Network address",
      "vlsm.table.range": "Usable range",
      "vlsm.table.broadcast": "Broadcast",
      "vlsm.table.capacity": "Capacity",
      "vlsm.table.loss": "Waste",
      "vlsm.copy": "Copy plan (CSV)",
      "vlsm.copied": "VLSM plan copied as CSV",
      "vlsm.err.base": "Invalid base network. Expected format: a.b.c.d/8-30.",
      "vlsm.err.small": "The base network must be a /30 at most.",
      "vlsm.err.hosts": "Invalid host count for “{name}” (integer between 1 and {max}).",
      "vlsm.err.toobig": "“{name}” needs more addresses than the base network.",
      "vlsm.err.overflow": "Not enough space: “{name}” no longer fits in the base network.",
      "vlsm.err.empty": "Add at least one subnet with a host count.",
      "vlsm.note.normalized": "Network normalised to its base address: {cidr}.",
      "vlsm.note.empty": "No subnet defined yet.",
      "conv.mask.input": "Mask or prefix",
      "conv.mask.placeholder": "255.255.255.0 or /24",
      "conv.invalid": "Invalid value.",
      "conv.mask.cidr": "CIDR prefix",
      "conv.mask.mask": "Dotted mask",
      "conv.mask.wildcard": "Wildcard mask",
      "conv.mask.binary": "Binary",
      "conv.ip.input": "IPv4 address",
      "conv.ip.decimal": "32-bit integer",
      "conv.ip.hex": "Hexadecimal",
      "conv.ip.binary": "Binary",
      "conv.note": "Every calculation runs locally in your browser. No data is sent anywhere.",
      "footer.note": "Standalone tool — no server, no dependency.",
      "footer.back": "Back to the project page",
      "footer.built": "built by DANDOU Jenovi",
      "footer.tech": "HTML · CSS · vanilla JavaScript",
      "a11y.tabs": "NetCalc tools"
    }
  };

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) ?? (I18N.fr[key] ?? key);
  const tf = (key, vars) => Object.entries(vars || {}).reduce(
    (out, [k, v]) => out.replace(new RegExp(`\\{${k}\\}`, "g"), String(v)),
    t(key)
  );
  const locale = () => (state.lang === "fr" ? "fr-FR" : "en-US");
  const fmt = (n) => Number(n).toLocaleString(locale());

  /* ---------- IPv4 helpers ---------- */

  function parseIPv4(value) {
    const parts = String(value).trim().split(".");
    if (parts.length !== 4) return null;
    const octets = [];
    for (const part of parts) {
      if (!/^\d{1,3}$/.test(part)) return null;
      const n = Number(part);
      if (n < 0 || n > 255) return null;
      octets.push(n);
    }
    return octets;
  }

  function ipToInt(ip) {
    return ip[0] * 16777216 + ip[1] * 65536 + ip[2] * 256 + ip[3];
  }

  function intToIp(value) {
    const n = value >>> 0;
    return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
  }

  function maskFromPrefix(prefix) {
    if (prefix === 0) return 0;
    return 4294967296 - 2 ** (32 - prefix);
  }

  function prefixFromMask(mask) {
    let seenZero = false;
    let count = 0;
    for (let i = 31; i >= 0; i -= 1) {
      const bit = Math.floor(mask / 2 ** i) % 2;
      if (bit === 1) {
        if (seenZero) return null;
        count += 1;
      } else {
        seenZero = true;
      }
    }
    return count;
  }

  function parseCIDR(value) {
    const raw = String(value).trim().replace(/\s+/g, "");
    if (!raw) return null;
    const [ipPart, prefixPart] = raw.split("/");
    const ip = parseIPv4(ipPart);
    if (!ip) return null;
    let prefix;
    if (prefixPart === undefined) {
      prefix = 32;
    } else {
      if (!/^\d{1,2}$/.test(prefixPart)) return null;
      prefix = Number(prefixPart);
      if (prefix > 32) return null;
    }
    const ipInt = ipToInt(ip);
    const mask = maskFromPrefix(prefix);
    const size = 2 ** (32 - prefix);
    const network = ipInt - (ipInt % size);
    const broadcast = network + size - 1;
    return { ip, ipInt, prefix, mask, network, broadcast, size };
  }

  function binaryMarkup(value, prefix) {
    let index = 0;
    return intToIp(value).split(".").map((octet) => {
      const bits = Number(octet).toString(2).padStart(8, "0");
      let out = "";
      for (const bit of bits) {
        out += index < prefix ? `<b>${bit}</b>` : `<i>${bit}</i>`;
        index += 1;
      }
      return out;
    }).join(".");
  }

  function addressType(ipInt) {
    const inRange = (base, prefix) => {
      const size = 2 ** (32 - prefix);
      return ipInt >= base && ipInt < base + size;
    };
    if (inRange(ipToInt([0, 0, 0, 0]), 8)) return "thisnet";
    if (inRange(ipToInt([10, 0, 0, 0]), 8)) return "private";
    if (inRange(ipToInt([172, 16, 0, 0]), 12)) return "private";
    if (inRange(ipToInt([192, 168, 0, 0]), 16)) return "private";
    if (inRange(ipToInt([100, 64, 0, 0]), 10)) return "cgnat";
    if (inRange(ipToInt([127, 0, 0, 0]), 8)) return "loopback";
    if (inRange(ipToInt([169, 254, 0, 0]), 16)) return "linklocal";
    if (inRange(ipToInt([192, 0, 2, 0]), 24)) return "documentation";
    if (inRange(ipToInt([198, 51, 100, 0]), 24)) return "documentation";
    if (inRange(ipToInt([203, 0, 113, 0]), 24)) return "documentation";
    if (inRange(ipToInt([224, 0, 0, 0]), 4)) return "multicast";
    if (ipInt === 4294967295) return "broadcast";
    if (inRange(ipToInt([240, 0, 0, 0]), 4)) return "reserved";
    return "public";
  }

  /* ---------- toast & clipboard ---------- */

  let toastTimer = null;
  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  async function copyText(text, successMessage) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        toast(successMessage);
        return;
      }
    } catch (err) { /* fall through */ }

    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(area);
    toast(ok ? successMessage : t("calc.copyfail"));
  }

  /* ---------- CIDR calculator ---------- */

  let lastCidr = null;

  function renderCIDR() {
    const input = $("#cidr-input");
    const error = $("#cidr-error");
    const results = $("#cidr-results");
    const note = $("#r-note");
    if (!input || !results) return;

    const parsed = parseCIDR(input.value);
    if (!parsed) {
      lastCidr = null;
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      if (error) error.hidden = false;
      results.hidden = true;
      return;
    }

    lastCidr = parsed;
    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
    if (error) error.hidden = true;
    results.hidden = false;

    const { prefix, mask, network, broadcast, size } = parsed;
    const total = size;
    const hosts = prefix === 32 ? 1 : prefix === 31 ? 2 : size - 2;
    const wildcard = 4294967295 - mask;
    const first = prefix >= 31 ? network : network + 1;
    const last = prefix >= 31 ? broadcast : broadcast - 1;

    $("#r-network").textContent = intToIp(network);
    $("#r-network-cidr").textContent = "/" + prefix;
    $("#r-broadcast").textContent = prefix === 32 ? "—" : intToIp(broadcast);
    $("#r-mask").textContent = intToIp(mask);
    $("#r-wildcard").textContent = intToIp(wildcard);
    $("#r-range").textContent = prefix === 32
      ? intToIp(network)
      : intToIp(first) + " – " + intToIp(last);
    $("#r-hosts").textContent = fmt(hosts);
    $("#r-total").textContent = fmt(total);
    $("#r-type").textContent = t("type." + addressType(parsed.ipInt));
    $("#r-prefix").textContent = "/" + prefix + " · " + prefix + " " + t("calc.bits.network");

    $("#bits-net-count").textContent = prefix;
    $("#bits-host-count").textContent = 32 - prefix;
    $("#bits-network").style.width = (prefix / 32) * 100 + "%";
    $("#bits-host").style.width = ((32 - prefix) / 32) * 100 + "%";
    $("#r-binary-ip").innerHTML = binaryMarkup(parsed.ipInt, prefix);
    $("#r-binary-mask").innerHTML = binaryMarkup(mask, prefix);

    if (note) {
      if (prefix === 31) {
        note.hidden = false;
        note.textContent = t("calc.note31");
      } else if (prefix === 32) {
        note.hidden = false;
        note.textContent = t("calc.note32");
      } else {
        note.hidden = true;
        note.textContent = "";
      }
    }
  }

  function cidrReport() {
    if (!lastCidr) return "";
    const p = lastCidr;
    const mask = intToIp(p.mask);
    const wildcard = intToIp(4294967295 - p.mask);
    const hosts = p.prefix === 32 ? 1 : p.prefix === 31 ? 2 : p.size - 2;
    const first = p.prefix >= 31 ? p.network : p.network + 1;
    const last = p.prefix >= 31 ? p.broadcast : p.broadcast - 1;
    const lines = [
      "NetCalc — " + t("calc.input"),
      "",
      "IP          : " + intToIp(p.ipInt) + "/" + p.prefix,
      t("calc.network") + " : " + intToIp(p.network) + "/" + p.prefix,
      t("calc.broadcast") + " : " + (p.prefix === 32 ? "—" : intToIp(p.broadcast)),
      t("calc.mask") + " : " + mask,
      t("calc.wildcard") + " : " + wildcard,
      t("calc.range") + " : " + intToIp(first) + " - " + intToIp(last),
      t("calc.hosts") + " : " + fmt(hosts),
      t("calc.total") + " : " + fmt(p.size),
      t("calc.type") + " : " + t("type." + addressType(p.ipInt))
    ];
    return lines.join("\n");
  }

  function initCIDR() {
    const input = $("#cidr-input");
    if (!input) return;

    input.addEventListener("input", renderCIDR);

    $$("[data-cidr]").forEach((chip) => {
      chip.addEventListener("click", () => {
        input.value = chip.getAttribute("data-cidr");
        renderCIDR();
        input.focus();
      });
    });

    const clear = $("#cidr-clear");
    if (clear) {
      clear.addEventListener("click", () => {
        input.value = "";
        renderCIDR();
        input.focus();
      });
    }

    const copy = $("#cidr-copy");
    if (copy) {
      copy.addEventListener("click", () => copyText(cidrReport(), t("calc.copied")));
    }

    renderCIDR();
  }

  /* ---------- VLSM planner ---------- */

  const PRESETS = {
    default: {
      base: "10.10.0.0/24",
      rows: [
        { name: { fr: "Direction", en: "Management" }, hosts: 50 },
        { name: { fr: "Comptabilité", en: "Accounting" }, hosts: 25 },
        { name: { fr: "Wi-Fi collaborateurs", en: "Staff Wi-Fi" }, hosts: 60 },
        { name: { fr: "Serveurs", en: "Servers" }, hosts: 10 },
        { name: { fr: "Liaison WAN", en: "WAN link" }, hosts: 2 }
      ]
    },
    pme: {
      base: "172.16.0.0/22",
      rows: [
        { name: { fr: "Administration", en: "Administration" }, hosts: 120 },
        { name: { fr: "Production", en: "Production" }, hosts: 60 },
        { name: { fr: "Wi-Fi invités", en: "Guest Wi-Fi" }, hosts: 40 },
        { name: { fr: "Serveurs", en: "Servers" }, hosts: 20 },
        { name: { fr: "Management", en: "Management" }, hosts: 10 },
        { name: { fr: "Liaison WAN", en: "WAN link" }, hosts: 2 }
      ]
    }
  };

  let vlsmRows = []; // {name: {fr,en} | string, hosts: number|null}
  let lastPlan = null;

  function nextPow2(min) {
    let size = 2;
    while (size < min) size *= 2;
    return size;
  }

  function planVLSM(baseValue, rows) {
    const base = parseCIDR(baseValue);
    if (!base || base.prefix > 30) return { error: base ? "small" : "base" };

    const baseSize = base.size;
    const baseEnd = base.network + baseSize;
    const maxHosts = baseSize - 2;

    const items = [];
    for (const row of rows) {
      const label = typeof row.name === "object"
        ? (row.name[state.lang] || row.name.fr)
        : (row.name || "");
      const hosts = Number(row.hosts);
      if (!Number.isInteger(hosts) || hosts < 1) {
        return { error: "hosts", name: label || "?", max: fmt(maxHosts) };
      }
      const size = nextPow2(hosts + 2);
      if (size > baseSize) return { error: "toobig", name: label || "?" };
      items.push({ label, hosts, size, order: items.length });
    }

    if (!items.length) return { error: "empty" };

    const sorted = [...items].sort((a, b) => b.size - a.size || a.order - b.order);
    let cursor = base.network;

    for (const item of sorted) {
      const aligned = Math.ceil(cursor / item.size) * item.size;
      if (aligned + item.size > baseEnd) {
        return { error: "overflow", name: item.label || "?" };
      }
      item.network = aligned;
      item.broadcast = aligned + item.size - 1;
      item.prefix = 32 - Math.log2(item.size);
      item.capacity = item.size - 2;
      item.loss = item.capacity - item.hosts;
      cursor = item.broadcast + 1;
    }

    const plans = [...items].sort((a, b) => a.network - b.network);
    const used = cursor - base.network;

    return {
      plans,
      base,
      capacity: baseSize,
      used,
      free: baseSize - used,
      rate: (used / baseSize) * 100
    };
  }

  function vlsmRowMarkup(row, index) {
    const name = typeof row.name === "object" ? (row.name[state.lang] || row.name.fr) : (row.name || "");
    const hosts = row.hosts === null || row.hosts === undefined ? "" : row.hosts;
    return `
      <div class="vlsm-row" data-row="${index}">
        <input type="text" class="mono" data-row-name value="${escapeAttr(name)}"
               placeholder="${escapeAttr(t("vlsm.rowName"))}" aria-label="${escapeAttr(t("vlsm.name"))} ${index + 1}">
        <input type="number" class="mono" data-row-hosts value="${escapeAttr(hosts)}" min="1" step="1"
               placeholder="0" aria-label="${escapeAttr(t("vlsm.hosts"))} ${index + 1}">
        <button class="row-del" type="button" data-row-del aria-label="${escapeAttr(t("vlsm.delete"))}" title="${escapeAttr(t("vlsm.delete"))}">✕</button>
      </div>`;
  }

  function escapeAttr(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  function renderVLSMRows() {
    const box = $("#vlsm-rows");
    if (!box) return;
    box.innerHTML = vlsmRows.map(vlsmRowMarkup).join("");

    $$("[data-row]", box).forEach((rowEl) => {
      const index = Number(rowEl.getAttribute("data-row"));
      const nameInput = $("[data-row-name]", rowEl);
      const hostsInput = $("[data-row-hosts]", rowEl);

      nameInput.addEventListener("input", () => {
        vlsmRows[index].name = nameInput.value;
        renderVLSMPlan();
      });
      hostsInput.addEventListener("input", () => {
        const raw = hostsInput.value.trim();
        vlsmRows[index].hosts = raw === "" ? null : Number(raw);
        renderVLSMPlan();
      });
      $("[data-row-del]", rowEl).addEventListener("click", () => {
        vlsmRows.splice(index, 1);
        renderVLSMRows();
        renderVLSMPlan();
      });
    });
  }

  function renderVLSMPlan() {
    const baseInput = $("#vlsm-base");
    const errorEl = $("#vlsm-error");
    const noteEl = $("#vlsm-normalized");
    const tbody = $("#vlsm-table-body");
    const summary = $("#vlsm-summary");
    if (!baseInput || !tbody) return;

    baseInput.classList.remove("is-invalid");
    if (errorEl) errorEl.hidden = true;
    if (noteEl) noteEl.hidden = true;

    const result = planVLSM(baseInput.value, vlsmRows);
    lastPlan = null;

    if (result.error) {
      baseInput.classList.toggle("is-invalid", result.error === "base" || result.error === "small");
      if (errorEl) {
        errorEl.hidden = false;
        if (result.error === "hosts") errorEl.textContent = tf("vlsm.err.hosts", result);
        else if (result.error === "toobig") errorEl.textContent = tf("vlsm.err.toobig", result);
        else if (result.error === "overflow") errorEl.textContent = tf("vlsm.err.overflow", result);
        else errorEl.textContent = t("vlsm.err." + result.error);
      }
      tbody.innerHTML = `<tr class="unused"><td colspan="9">${t("vlsm.note.empty")}</td></tr>`;
      ["#s-base", "#s-capacity", "#s-used", "#s-free", "#s-rate"].forEach((sel) => {
        const cell = $(sel);
        if (cell) cell.textContent = "—";
      });
      if (summary) summary.setAttribute("aria-busy", "false");
      return;
    }

    lastPlan = result;

    if (noteEl) {
      const normalized = intToIp(result.base.network) + "/" + result.base.prefix;
      const typed = baseInput.value.trim().replace(/\s+/g, "");
      if (typed.split("/")[0] !== intToIp(result.base.network) || Number(typed.split("/")[1]) !== result.base.prefix) {
        noteEl.hidden = false;
        noteEl.textContent = tf("vlsm.note.normalized", { cidr: normalized });
      }
    }

    tbody.innerHTML = result.plans.map((plan) => {
      const first = plan.network + 1;
      const last = plan.broadcast - 1;
      return `
        <tr>
          <td>${escapeAttr(plan.label || "—")}</td>
          <td>${fmt(plan.hosts)}</td>
          <td><span class="cidr-pill">/${plan.prefix}</span></td>
          <td>${intToIp(maskFromPrefix(plan.prefix))}</td>
          <td>${intToIp(plan.network)}</td>
          <td>${intToIp(first)} – ${intToIp(last)}</td>
          <td>${intToIp(plan.broadcast)}</td>
          <td>${fmt(plan.capacity)}</td>
          <td><span class="loss">${fmt(plan.loss)}</span></td>
        </tr>`;
    }).join("");

    $("#s-base").textContent = intToIp(result.base.network) + "/" + result.base.prefix;
    $("#s-capacity").textContent = fmt(result.capacity);
    $("#s-used").textContent = fmt(result.used);
    $("#s-free").textContent = fmt(result.free);
    $("#s-rate").textContent = result.rate.toFixed(1) + " %";
    if (summary) summary.setAttribute("aria-busy", "false");
  }

  function vlsmCSV() {
    if (!lastPlan) return "";
    const head = [
      t("vlsm.table.name"), t("vlsm.table.need"), t("vlsm.table.cidr"), t("vlsm.table.mask"),
      t("vlsm.table.network"), t("vlsm.table.range"), t("vlsm.table.broadcast"),
      t("vlsm.table.capacity"), t("vlsm.table.loss")
    ];
    const rows = lastPlan.plans.map((plan) => [
      '"' + String(plan.label || "").replace(/"/g, '""') + '"',
      plan.hosts,
      "/" + plan.prefix,
      intToIp(maskFromPrefix(plan.prefix)),
      intToIp(plan.network),
      intToIp(plan.network + 1) + " - " + intToIp(plan.broadcast - 1),
      intToIp(plan.broadcast),
      plan.capacity,
      plan.loss
    ].join(";"));
    return [head.join(";"), ...rows].join("\n");
  }

  function loadPreset(key) {
    const preset = PRESETS[key] || PRESETS.default;
    const baseInput = $("#vlsm-base");
    if (baseInput) baseInput.value = preset.base;
    vlsmRows = preset.rows.map((row) => ({ name: { ...row.name }, hosts: row.hosts }));
    renderVLSMRows();
    renderVLSMPlan();
  }

  function initVLSM() {
    const baseInput = $("#vlsm-base");
    if (!baseInput) return;

    baseInput.addEventListener("input", renderVLSMPlan);

    $("#vlsm-add").addEventListener("click", () => {
      vlsmRows.push({ name: "", hosts: null });
      renderVLSMRows();
      renderVLSMPlan();
      const rows = $$("[data-row-name]");
      const last = rows[rows.length - 1];
      if (last) last.focus();
    });

    $("#vlsm-preset").addEventListener("click", () => loadPreset("pme"));

    $("#vlsm-reset").addEventListener("click", () => {
      loadPreset("default");
      baseInput.focus();
    });

    $("#vlsm-copy").addEventListener("click", () => {
      if (!lastPlan) {
        toast(t("vlsm.err.empty"));
        return;
      }
      copyText(vlsmCSV(), t("vlsm.copied"));
    });

    loadPreset("default");
  }

  /* ---------- converters ---------- */

  function renderMask() {
    const input = $("#mask-input");
    const error = $("#mask-error");
    if (!input) return;

    const raw = input.value.trim().replace(/\s+/g, "");
    let prefix = null;

    if (/^\/?\d{1,2}$/.test(raw)) {
      const candidate = Number(raw.replace("/", ""));
      if (candidate >= 0 && candidate <= 32) prefix = candidate;
    } else {
      const ip = parseIPv4(raw);
      if (ip) prefix = prefixFromMask(ipToInt(ip));
    }

    if (prefix === null) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      if (error) error.hidden = false;
      $("#c-prefix").textContent = "—";
      $("#c-mask").textContent = "—";
      $("#c-wildcard").textContent = "—";
      $("#c-binary").textContent = "—";
      return;
    }

    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
    if (error) error.hidden = true;

    const mask = maskFromPrefix(prefix);
    $("#c-prefix").textContent = "/" + prefix;
    $("#c-mask").textContent = intToIp(mask);
    $("#c-wildcard").textContent = intToIp(4294967295 - mask);
    $("#c-binary").innerHTML = binaryMarkup(mask, prefix);
  }

  function renderIP() {
    const input = $("#ip-input");
    const error = $("#ip-error");
    if (!input) return;

    const ip = parseIPv4(input.value);
    if (!ip) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      if (error) error.hidden = false;
      $("#i-decimal").textContent = "—";
      $("#i-hex").textContent = "—";
      $("#i-binary").textContent = "—";
      return;
    }

    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
    if (error) error.hidden = true;

    const value = ipToInt(ip);
    $("#i-decimal").textContent = fmt(value);
    $("#i-hex").textContent = "0x" + value.toString(16).toUpperCase().padStart(8, "0");
    $("#i-binary").textContent = ip.map((octet) => octet.toString(2).padStart(8, "0")).join(".");
  }

  function initConverters() {
    const mask = $("#mask-input");
    const ip = $("#ip-input");
    if (mask) mask.addEventListener("input", renderMask);
    if (ip) ip.addEventListener("input", renderIP);
    renderMask();
    renderIP();
  }

  /* ---------- tabs ---------- */

  function initTabs() {
    const tabs = $$(".tab");
    if (!tabs.length) return;

    const select = (tab, focus = false) => {
      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
        const panel = $("#" + item.getAttribute("aria-controls"));
        if (panel) panel.hidden = !active;
      });
      if (focus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (event) => {
        let next = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") next = tabs[(index + 1) % tabs.length];
        if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === "Home") next = tabs[0];
        if (event.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          event.preventDefault();
          select(next, true);
        }
      });
    });
  }

  /* ---------- language ---------- */

  function applyLanguage() {
    document.documentElement.lang = state.lang;

    $$("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    $$("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    const toggle = $("#lang-toggle");
    if (toggle) {
      $(".lang-fr", toggle).classList.toggle("is-active", state.lang === "fr");
      $(".lang-en", toggle).classList.toggle("is-active", state.lang === "en");
      toggle.setAttribute("aria-label", state.lang === "fr"
        ? "FR / EN — Switch to English"
        : "FR / EN — Passer en français");
    }

    document.title = t("meta.title");
    renderVLSMRows();
    renderVLSMPlan();
    renderCIDR();
    renderMask();
    renderIP();
  }

  function initLanguage() {
    let saved = null;
    try { saved = localStorage.getItem(storeKey); } catch (err) { saved = null; }
    state.lang = saved === "en" || saved === "fr" ? saved : "fr";

    const toggle = $("#lang-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        state.lang = state.lang === "fr" ? "en" : "fr";
        try { localStorage.setItem(storeKey, state.lang); } catch (err) { /* storage unavailable */ }
        applyLanguage();
      });
    }

    applyLanguage();
  }

  /* ---------- boot ---------- */

  initLanguage();
  initTabs();
  initCIDR();
  initVLSM();
  initConverters();
})();
