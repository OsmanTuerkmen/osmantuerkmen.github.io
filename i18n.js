// Language switch (EN/DE). English lives in index.html; German comes from the table below.
// Elements opt in with data-i18n="key" (inner HTML) or data-i18n-attr="attr:key;attr:key".
(() => {
  const de = {
    'meta.description': 'Osman Türkmen – Wirtschaftsinformatik an der WU Wien, Data Science, angewandtes Machine Learning und Geodatenanalyse. Projekte, Werdegang und Kontakt.',
    'meta.ogDescription': 'Wirtschaftsinformatik an der WU Wien: Data Science, Machine Learning und Geodatenanalyse.',
    'skip': 'Zum Inhalt springen',
    'lang.switch': 'Zu Englisch wechseln',
    'nav.label': 'Hauptnavigation',
    'nav.about': 'Über mich',
    'nav.experience': 'Erfahrung',
    'nav.projects': 'Projekte',
    'nav.education': 'Ausbildung',
    'nav.contact': 'Kontakt',
    'hero.title': 'Hallo, ich bin <span class="highlight">Osman.</span>',
    'hero.intro': 'Ich studiere Wirtschaftsinformatik an der WU Wien und arbeite mit Daten – vor allem mit Machine Learning und Geodatenanalyse.',
    'hero.projects': 'Meine Projekte ansehen',
    'hero.contact': 'Kontakt aufnehmen',
    'hero.portrait': 'Porträt von Osman Türkmen',
    'about.title': 'Über mich',
    'about.lead': 'Die meisten meiner Projekte verbinden Daten, Machine Learning und Software.',
    'about.text': 'Meine jüngsten Arbeiten reichen von LLM-Fine-Tuning und Gebärdenspracherkennung bis zu Hochwasserrisikokarten und einem simulierten Schachroboter in NVIDIA Isaac Sim.',
    'about.github': 'Mein GitHub-Profil',
    'experience.title': 'Erfahrung',
    'experience.rbi.date': 'Okt 2026 – heute',
    'experience.rbi.role': 'Werkstudent · Recovery &amp; Resolution Planning',
    'experience.rbi.text': 'Strategische und regulatorische Projekte, Reporting und Krisenvorsorge sowie Digitalisierungs-, Datenbank- und KI-Initiativen.',
    'experience.oenb.date': 'Jän 2026 – Jun 2026',
    'experience.oenb.name': 'Oesterreichische Nationalbank',
    'experience.oenb.role': 'Research Assistant',
    'experience.oenb.text': 'Aufbau eines Paneldatensatzes zu Kreditengagements und Klimarisiken, Geodatenanalysen in R und Mitarbeit an einem Shiny-Dashboard.',
    'experience.oenb.badge': 'Co-Autor · OeNB-Working-Paper zur Hochwasserexposition österreichischer Kreditportfolios (in Vorbereitung)',
    'projects.title': 'Projekte',
    'projects.technologies': 'Technologien',
    'projects.link': 'Projekt auf GitHub ansehen',
    'projects.flood.eyebrow': 'Geodaten · WU × infrared.city',
    'projects.flood.title': 'Hochwasserrisiko-Projekt',
    'projects.flood.text1': 'Welche Teile einer Stadt sind am stärksten hochwassergefährdet? Im Data Science Lab der WU hat unser Team Satellitenbilder, Höhen-, Niederschlags- und Kartendaten kombiniert.',
    'projects.flood.text2': 'Mein Schwerpunkt: Geodatenanalyse und Merkmale wie Vegetation, bebaute Flächen und Geländeneigung.',
    'projects.signly.eyebrow': 'Angewandtes ML · Hackathon',
    'projects.signly.text': 'Ein Browser-Prototyp, der zwölf einzelne ASL-Gebärden erkennt. Hand- und Körper-Landmarks werden lokal verarbeitet, die Kamerabilder bleiben auf dem Gerät.',
    'projects.chess.eyebrow': 'Statistische Modellierung · Schachanalyse',
    'projects.chess.title': 'Vorhersage von Schachpartien',
    'projects.chess.text': 'Wie verändern sich die Gewinnchancen im Laufe einer Partie? Eine Analyse von mehr als 130.000 Lichess-Partien verbindet Engine-Bewertungen, Spielstärke und Zeitdruck.',
    'education.title': 'Ausbildung',
    'education.wu.date': 'Mai 2024 – heute',
    'education.wu.name': 'WU Wien <span class="company-note">(Wirtschaftsuniversität Wien)</span>',
    'education.wu.role': 'BSc Wirtschafts- und Sozialwissenschaften · Studienzweig Wirtschaftsinformatik',
    'education.wu.specializations': 'Schwerpunkte',
    'education.wu.production': 'Produktionsmanagement',
    'education.wu.badge': 'Stipendium 2025',
    'education.school.date': 'Sep 2015 – Jun 2023',
    'education.school.name': 'BG/BRG Franklinstraße 21, Wien',
    'education.school.role': 'Matura mit ausgezeichnetem Erfolg',
    'education.school.badge': 'Notendurchschnitt 1,2 (1 = beste Note)',
    'toolkit.title': 'Toolkit',
    'toolkit.languages': 'Programmiersprachen',
    'toolkit.vision': 'Computer Vision &amp; Robotik',
    'toolkit.geo': 'Geodaten &amp; Visualisierung',
    'contact.title': 'Kontakt',
    'contact.email': 'Schreib mir eine E-Mail',
    'footer.top': 'Nach oben',
  };

  const STORAGE_KEY = 'lang';
  const root = document.documentElement;
  const textEls = [...document.querySelectorAll('[data-i18n]')];
  const attrEls = [...document.querySelectorAll('[data-i18n-attr]')];
  const parseAttrs = (el) => el.dataset.i18nAttr.split(';').map((pair) => pair.split(':').map((s) => s.trim()));

  // Remember the English originals so switching back needs no second table.
  const en = new Map();
  textEls.forEach((el) => en.set(el, { html: el.innerHTML }));
  attrEls.forEach((el) => {
    const saved = en.get(el) || {};
    saved.attrs = Object.fromEntries(parseAttrs(el).map(([attr]) => [attr, el.getAttribute(attr)]));
    en.set(el, saved);
  });

  const apply = (lang) => {
    const german = lang === 'de';
    textEls.forEach((el) => {
      const html = german ? de[el.dataset.i18n] : en.get(el).html;
      if (html != null) el.innerHTML = html;
    });
    attrEls.forEach((el) => {
      parseAttrs(el).forEach(([attr, key]) => {
        const value = german ? de[key] : en.get(el).attrs[attr];
        if (value != null) el.setAttribute(attr, value);
      });
    });
    root.lang = german ? 'de' : 'en';
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: root.lang } }));
  };

  const stored = (() => { try { return localStorage.getItem(STORAGE_KEY); } catch { return null; } })();
  const preferred = (navigator.languages || [navigator.language || '']).some((l) => /^de\b/i.test(l)) ? 'de' : 'en';
  const initial = stored === 'de' || stored === 'en' ? stored : preferred;
  if (initial !== 'en') apply(initial);

  const button = document.querySelector('#lang-switch');
  if (button) {
    button.hidden = false;
    button.addEventListener('click', () => {
      const next = root.lang === 'de' ? 'en' : 'de';
      apply(next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch { /* private mode: keep it for this visit */ }
    });
  }
})();
