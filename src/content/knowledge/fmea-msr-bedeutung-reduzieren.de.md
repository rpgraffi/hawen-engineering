---
title: Darf man die Bedeutung in der FMEA-MSR reduzieren?
description: Das System erkennt einen Fehler und reagiert. Ist die Fehlerfolge dadurch weniger schwer? Was das Handbuch zulässt und warum wir strenger vorgehen.
topic: FMEA-MSR
order: 4
---
Unsere Antwort lautet: nein. Die Bedeutung (S) beschreibt, wie schwer die ursprüngliche Fehlerfolge wiegt. Daran ändert auch eine gute Überwachung nichts.

In der Praxis wird die Bedeutung trotzdem oft herabgestuft, sobald ein System Fehler erkennt. Manche FMEA-Software erledigt das automatisch, ohne dass jemand die tatsächliche Erkennungsleistung prüft.

## Was das Handbuch zulässt

Das FMEA-Handbuch von AIAG und VDA (2019) kennt genau eine Ausnahme. Nur bei der Bewertung M = 1 zählt für die Aufgabenpriorität die abgeschwächte statt der ursprünglichen Fehlerfolge. Dafür müssen alle Bedingungen erfüllt sein:

- Das System erkennt den Fehler immer und automatisch.
- Die Diagnoseabdeckung liegt deutlich über 99,9 %.
- Das System reagiert immer automatisch und innerhalb der Fehlerbehandlungszeit.

Bei jeder schlechteren Bewertung von M bleibt die ursprüngliche Fehlerfolge maßgeblich.

## Unser Vorgehen

Wir nutzen auch diese Ausnahme nicht. Die Bedeutung bleibt immer unverändert. Die Risikominderung zeigt sich an zwei anderen Stellen:

- an der Qualität der Überwachung, also an der Bewertung M
- an einer Systemreaktion, die nachweislich wirksam und angemessen ist

## Ein Beispiel

Eine zu hohe Versorgungsspannung verursacht falsche Signale in einem sicherheitsrelevanten Bauteil. Erkennt das System den Fehler und reagiert richtig, sinkt das Risiko. Die mögliche Folge falscher Signale bleibt jedoch genauso schwer.

## Was bei einer Herabstufung droht

- Die tatsächliche Kritikalität ist in der Analyse nicht mehr sichtbar.
- Die Anforderungen an die Überwachung fallen zu schwach aus.
- Besondere Merkmale werden übersehen.

## Welche Fehler in die Betrachtung gehören

ISO 26262 richtet den Blick auf sicherheitsrelevante elektrische und elektronische Systeme. Wir empfehlen, in der FMEA-MSR alle zufälligen Fehler im Betrieb zu betrachten. Dazu gehören auch mechanische Fehler wie eine Undichtigkeit und Fehler ohne Sicherheitsbezug, etwa eine instabile Anzeige.

## Fragen für Ihre FMEA-MSR

- Stuft Ihre Software die Bedeutung automatisch herab?
- Ist die Diagnoseabdeckung belegt oder nur geschätzt?
- Ist nachgewiesen, dass die Systemreaktion rechtzeitig erfolgt?
- Ist die ursprüngliche Fehlerfolge weiterhin dokumentiert?

## Fazit

Eine gute Überwachung senkt das Risiko, nicht die Schwere der Folge. Wer beides trennt, erkennt, wie viel von der Überwachung abhängt. Mehr dazu lesen Sie auf unserer Seite zur [FMEA-MSR](/fmea-msr).
