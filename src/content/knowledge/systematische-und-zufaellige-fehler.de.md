---
title: Systematische und zufällige Fehler in der PFMEA
description: Wie lassen sich systematische und zufällige Fehler in der Prozess-FMEA unterscheiden? Eine klare Trennung nach Phasen, erklärt am Beispiel Smartphone.
topic: Prozess-FMEA
order: 5
---
In der Design-FMEA ist die Unterscheidung vertraut: Systematische Fehler werden in der Entwicklung vermieden, zufällige Fehler werden im Betrieb überwacht. In der Prozess-FMEA (PFMEA) fehlt diese Trennung häufig. Dabei schafft sie auch dort Klarheit.

## Der Unterschied

- **Systematische Fehler** entstehen, weil Produkt oder Prozess nicht richtig ausgelegt sind. Sie treten unter denselben Bedingungen immer wieder auf.
- **Zufällige Fehler** treten vereinzelt auf, obwohl die Auslegung stimmt. In der Fertigung heißen sie oft sporadische Fehler.

## Ein Beispiel: das Smartphone

<figure class="quad">
<div class="fixed">
<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="24" y="5" width="48" height="86" rx="10" /><path class="accent" d="M35 25h26c5 17 5 33 0 50H35c-5-17-5-33 0-50Z" /><path class="accent" d="M43 25v-5h10v5" /><path d="M14 42v16M82 42v16" /></svg>
<p class="kind"><b>Design-FMEA</b> Systematisch</p>
<h3>Bauraum für den Akku ist zu knapp</h3>
<p><b>Vermeidung:</b> Toleranzrechnung mit Ausdehnung der Zelle</p>
<p><b>Entdeckung:</b> Validierung in der Entwicklung</p>
<p class="when">Wirkt in: <b>Produktentwicklung</b></p>
</div>
<div class="random">
<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="24" y="5" width="48" height="86" rx="10" /><rect x="36" y="50" width="24" height="29" rx="4" /><path d="M43 50v-4h10v4" /><path class="accent" d="M39 38c-4-5 4-8 0-14M48 38c-4-5 4-8 0-14M57 38c-4-5 4-8 0-14" /></svg>
<p class="kind"><b>Design-FMEA</b> Zufällig</p>
<h3>Akku überhitzt</h3>
<p><b>Überwachung:</b> Temperaturüberwachung</p>
<p><b>Systemreaktion:</b> Leistung stufenweise senken</p>
<p class="when">Wirkt in: <b>Betrieb (FMEA-MSR)</b></p>
</div>
<div class="fixed">
<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="24" y="5" width="48" height="86" rx="10" /><path d="M33 66h30M33 54h30" /><path class="accent" d="M33 41c5-9 9-9 13-1s8 5 17-7" /><path d="M33 78h30" /></svg>
<p class="kind"><b>Prozess-FMEA</b> Systematisch</p>
<h3>OLED-Schichten sind ungleichmäßig</h3>
<p><b>Vermeidung:</b> Präziser Schichtauftrag</p>
<p><b>Entdeckung:</b> Prozessvalidierung und Probefertigung</p>
<p class="when">Wirkt in: <b>Prozessentwicklung</b></p>
</div>
<div class="random">
<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="24" y="5" width="48" height="86" rx="10" /><path d="M34.5 20h.01" /><path d="M43.5 20h.01" /><path d="M52.5 20h.01" /><path d="M61.5 20h.01" /><path d="M34.5 31.2h.01" /><path d="M43.5 31.2h.01" /><circle class="accent on" cx="52.5" cy="31.2" r="3.4" /><path d="M61.5 31.2h.01" /><path d="M34.5 42.4h.01" /><circle class="accent on" cx="43.5" cy="42.4" r="3.4" /><path d="M52.5 42.4h.01" /><path d="M61.5 42.4h.01" /><path d="M34.5 53.599999999999994h.01" /><path d="M43.5 53.599999999999994h.01" /><path d="M52.5 53.599999999999994h.01" /><path d="M61.5 53.599999999999994h.01" /><path d="M34.5 64.8h.01" /><circle class="accent on" cx="43.5" cy="64.8" r="3.4" /><path d="M52.5 64.8h.01" /><path d="M61.5 64.8h.01" /><path d="M34.5 76h.01" /><path d="M43.5 76h.01" /><path d="M52.5 76h.01" /><path d="M61.5 76h.01" /></svg>
<p class="kind"><b>Prozess-FMEA</b> Zufällig</p>
<h3>Partikel gelangen auf das Display</h3>
<p><b>Prüfung:</b> Automatische Suche nach toten Pixeln</p>
<p><b>Reaktionsplan:</b> Teil aussortieren</p>
<p class="when">Wirkt in: <b>Laufende Fertigung</b></p>
</div>
<figcaption>Vier Fehler, vier Zeitpunkte für wirksame Maßnahmen</figcaption>
</figure>

Die zufälligen Fehler im Betrieb betrachtet die [FMEA-MSR](/fmea-msr). Für die zufälligen Fehler in der Fertigung gibt es im Handbuch kein eigenes Kapitel. Umso wichtiger ist es, sie in der Prozess-FMEA klar zu kennzeichnen.

## Was sich daraus ergibt

- Maßnahmen gegen systematische Fehler gehören in die **Prozessentwicklung**.
- Maßnahmen gegen zufällige Fehler gehören in die **laufende Fertigung** und sind die Grundlage für den Produktionslenkungsplan.

## Die Bewertung

Die Entdeckungstabelle im Handbuch von AIAG und VDA (2019) nennt sowohl die Reife der Prüfmethode als auch die Gelegenheit zur Entdeckung. Damit lassen sich die Risiken der Prozessentwicklung und der laufenden Fertigung getrennt bewerten.

## Fazit

Die Trennung macht sichtbar, wann eine Maßnahme wirken muss und wer dafür zuständig ist. Wir moderieren Prozess-FMEAs nach diesem Ansatz. Mehr dazu lesen Sie auf unserer Seite zur [Prozess-FMEA](/prozess-fmea).
