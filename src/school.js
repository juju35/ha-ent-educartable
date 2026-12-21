// One resolver for cards and panels. Keep the two sources independent: "off" is authoritative.
export function schoolNotice(view, family = false, now = new Date()) {
  const hass = view._hass;
  if (!hass?.states) return;
  const states = hass.states;
  const options = { ...view._panel?.config, ...view._config };
  const id = (key, fallback) => {
    const value = options[key] || states["input_text." + key]?.state;
    return /^calendar\.[a-z0-9_]+$/.test(value) ? value : fallback;
  };
  const schoolId = id("school_calendar", "calendar.vacances_scolaires");
  const holidayId = id("holiday_calendar", "calendar.france");
  const school = states[schoolId];
  const holiday = states[holidayId];
  const academy = options.school_academy || states["input_text.school_academy"]?.state || "";
  const zone = options.holiday_zone || states["input_text.holiday_zone"]?.state || "metropole";
  const active = (entity) => entity?.state === "on" || entity?.state === "off";
  const useApi = options.school_api !== false && states["input_boolean.school_api"]?.state !== "off" && (hass.config?.country === "FR" ||
    Boolean(academy && !["unknown", "unavailable"].includes(academy)) || schoolId in states || holidayId in states);
  const root = view.shadowRoot || view._root;
  const container = () => root?.querySelector?.("main, ha-card, .content");
  if (!container()?.prepend) return;
  const formatter = schoolNotice.formatter ??= new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" });
  const day = (value) => formatter.format(new Date(value));
  const today = day(now);
  const tomorrow = new Date(Date.parse(today + "T12:00:00Z") + 86400000).toISOString().slice(0, 10);
  const language = hass.language === "sr-Latn" ? hass.language : (hass.language || "fr").split("-")[0];
  const fr = language === "fr";
  const key = JSON.stringify([today, schoolId, holidayId, school?.state, holiday?.state, school?.attributes?.message,
    holiday?.attributes?.message, school?.last_updated, holiday?.last_updated, academy, zone, useApi, language]);
  const paint = (text) => {
    const target = container();
    if (!target?.prepend) return;
    let notice = root.querySelector("[data-school-notice]");
    if (!text) {
      notice?.remove();
      return;
    }
    if (!notice) {
      notice = document.createElement("div");
      notice.setAttribute("data-school-notice", "");
      notice.setAttribute("role", "status");
      notice.style.cssText = "grid-column:1/-1;flex:none;padding:9px 14px;text-align:center;font-weight:600;background:var(--secondary-background-color,#eef4fb);color:var(--primary-text-color,#193958)";
      if (target.matches(".content")) target.before(notice);
      else target.prepend(notice);
    }
    if (notice.textContent !== text) notice.textContent = text;
  };
  const previous = view._schoolResult;
  if (previous?.key === key && previous.expires > Date.now()) {
    paint(previous.text);
    return;
  }
  const result = { key, expires: Date.now() + 3600000, text: "" };
  view._schoolResult = result;
  const cache = schoolNotice.cache ??= new Map();
  function official(url) {
    for (const [address, item] of cache) if (item.expires <= Date.now()) cache.delete(address);
    const hit = cache.get(url);
    if (hit?.expires > Date.now()) return hit.request;
    const entry = { expires: Date.now() + 86400000 };
    entry.request = fetch(url, { credentials: "omit", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(6000) })
      .then((response) => {
        if (!response.ok) throw new Error("Calendar unavailable");
        return response.json();
      }).catch(() => {
        entry.expires = Date.now() + 300000;
        return null;
      });
    cache.set(url, entry);
    return entry.request;
  }
  const words = {
    fr: ["Jour férié", "Pont scolaire", "Vacances scolaires"],
    de: ["Feiertag", "Brückentag", "Schulferien"],
    es: ["Festivo", "Puente escolar", "Vacaciones escolares"],
    it: ["Festività", "Ponte scolastico", "Vacanze scolastiche"],
    nl: ["Feestdag", "Brugdag", "Schoolvakantie"],
    pt: ["Feriado", "Ponte escolar", "Férias escolares"],
    pl: ["Święto", "Dzień wolny", "Ferie szkolne"],
    cs: ["Svátek", "Ředitelské volno", "Školní prázdniny"],
    da: ["Helligdag", "Fridag", "Skoleferie"],
    sv: ["Helgdag", "Klämdag", "Skollov"],
    ro: ["Sărbătoare legală", "Zi liberă", "Vacanță școlară"],
    hu: ["Ünnepnap", "Pihenőnap", "Iskolai szünet"],
    sk: ["Sviatok", "Voľný deň", "Školské prázdniny"],
    sl: ["Praznik", "Prost dan", "Šolske počitnice"],
    lv: ["Svētku diena", "Brīvdiena", "Skolas brīvlaiks"],
    el: ["Αργία", "Ημέρα χωρίς μάθημα", "Σχολικές διακοπές"],
    bg: ["Празник", "Неучебен ден", "Училищна ваканция"],
    ru: ["Праздник", "Выходной", "Школьные каникулы"],
    uk: ["Свято", "Вихідний", "Шкільні канікули"],
    "sr-Latn": ["Praznik", "Nenastavni dan", "Školski raspust"],
    sr: ["Празник", "Ненаставни дан", "Школски распуст"],
  }[language] || ["Public holiday", "School bridge day", "School holidays"];
  const label = (name, isSchool) => {
    if (!isSchool) return [words[0], name].filter(Boolean).join(" · ");
    if (/^pont\b/i.test(name)) return fr ? name : words[1] + " · " + name;
    if (fr && /vacances/i.test(name)) return name;
    return [words[2], name].filter(Boolean).join(" · ");
  };
  async function fallback(date, isSchool) {
    if (!useApi || typeof fetch !== "function") return "";
    const year = Number(date.slice(0, 4));
    if (!isSchool) {
      if (!/^[a-z-]+$/.test(zone)) return "";
      const holidays = await official("https://calendrier.api.gouv.fr/jours-feries/" + zone + "/" + year + ".json");
      if (!holidays) result.expires = Date.now() + 300000;
      return holidays?.[date] ? label(holidays[date], false) : "";
    }
    if (!/^[\p{L} -]+$/u.test(academy) || /^(unknown|unavailable)$/.test(academy)) return "";
    const start = date.slice(5, 7) < "09" ? year - 1 : year;
    const where = `location='${academy}' AND (annee_scolaire='${start}-${start + 1}' OR annee_scolaire='${start - 1}-${start}')`;
    const data = await official("https://data.education.gouv.fr/api/explore/v2.1/catalog/datasets/fr-en-calendrier-scolaire/records?limit=100&where=" + encodeURIComponent(where));
    if (!data) result.expires = Date.now() + 300000;
    const event = data?.results?.find((row) => row.start_date && row.end_date && row.population !== "Enseignants" && /^(vacances|pont)\b/i.test(row.description)
      && day(row.start_date) <= date && date <= day(row.end_date));
    return event ? label(event.description, true) : "";
  }
  function current(entity, isSchool) {
    if (!active(entity)) return fallback(today, isSchool);
    return entity.state === "on" ? label(entity.attributes?.message, isSchool) : "";
  }
  async function next(entity, calendar, isSchool) {
    if (active(entity) && entity.state === "on" && entity.attributes?.end_time?.slice(0, 10) > tomorrow) return true;
    if (active(entity) && hass.callApi) {
      try {
        const events = await hass.callApi("GET", "calendars/" + calendar + "?start=" + today + "T12:00:00Z&end=" + tomorrow + "T22:00:00Z");
        return events.some((event) => {
          const start = event.start?.date || day(event.start?.dateTime);
          const end = event.end?.date || day(Date.parse(event.end?.dateTime) - 1);
          return start <= tomorrow && (event.end?.date ? tomorrow < end : tomorrow <= end);
        });
      } catch {
        // Only this calendar failed. Keep the other source authoritative.
      }
    }
    return Boolean(await fallback(tomorrow, isSchool));
  }
  const values = [current(holiday, false), current(school, true)];
  result.text = values.filter((value) => typeof value === "string" && value).join(" · ");
  paint(result.text);
  const tasks = family ? [...values, next(school, schoolId, true), next(holiday, holidayId, false)] : values;
  result.ready = Promise.all(tasks).then(([publicDay, schoolDay, nextSchool, nextHoliday]) => {
    if (view._schoolResult !== result) return;
    result.text = [publicDay, schoolDay].filter(Boolean).join(" · ");
    paint(result.text);
    const closed = Boolean(nextSchool || nextHoliday);
    if (family && closed !== Boolean(view._schoolClosedTomorrow)) {
      view._schoolClosedTomorrow = closed;
      view._render();
    }
  }).catch(() => { result.expires = Date.now() + 300000; });
}
