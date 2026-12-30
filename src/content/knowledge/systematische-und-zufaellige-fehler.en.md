---
title: Systematic and random failures in PFMEA
description: How can systematic and random failures be distinguished in a process FMEA? A clear separation by phase, explained using a smartphone example.
topic: Process FMEA
order: 5
---
In design FMEA, the distinction is familiar: systematic failures are prevented during development, random failures are monitored during operation. In process FMEA (PFMEA), this separation is often missing, although it creates clarity there too.

## The difference

- **Systematic failures** occur because the product or process is not designed correctly. Under the same conditions, they occur again and again.
- **Random failures** occur in isolated cases even though the design is correct. In production, they are often called sporadic failures.

## An example: the smartphone

<figure class="quad">
<div class="fixed">
<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="24" y="5" width="48" height="86" rx="10" /><path class="accent" d="M35 25h26c5 17 5 33 0 50H35c-5-17-5-33 0-50Z" /><path class="accent" d="M43 25v-5h10v5" /><path d="M14 42v16M82 42v16" /></svg>
<p class="kind"><b>Design FMEA</b> Systematic</p>
<h3>Space for the battery is too limited</h3>
<p><b>Prevention:</b> Tolerance calculation including cell expansion</p>
<p><b>Detection:</b> Validation during development</p>
<p class="when">Takes effect in: <b>Product development</b></p>
</div>
<div class="random">
<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="24" y="5" width="48" height="86" rx="10" /><rect x="36" y="50" width="24" height="29" rx="4" /><path d="M43 50v-4h10v4" /><path class="accent" d="M39 38c-4-5 4-8 0-14M48 38c-4-5 4-8 0-14M57 38c-4-5 4-8 0-14" /></svg>
<p class="kind"><b>Design FMEA</b> Random</p>
<h3>Battery overheats</h3>
<p><b>Monitoring:</b> Temperature monitor</p>
<p><b>System response:</b> Reduce power in stages</p>
<p class="when">Takes effect in: <b>Field operation (FMEA-MSR)</b></p>
</div>
<div class="fixed">
<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="24" y="5" width="48" height="86" rx="10" /><path d="M33 66h30M33 54h30" /><path class="accent" d="M33 41c5-9 9-9 13-1s8 5 17-7" /><path d="M33 78h30" /></svg>
<p class="kind"><b>Process FMEA</b> Systematic</p>
<h3>OLED layers are uneven</h3>
<p><b>Prevention:</b> Precise layer application</p>
<p><b>Detection:</b> Process validation and test production</p>
<p class="when">Takes effect in: <b>Process development</b></p>
</div>
<div class="random">
<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="24" y="5" width="48" height="86" rx="10" /><path d="M34.5 20h.01" /><path d="M43.5 20h.01" /><path d="M52.5 20h.01" /><path d="M61.5 20h.01" /><path d="M34.5 31.2h.01" /><path d="M43.5 31.2h.01" /><circle class="accent on" cx="52.5" cy="31.2" r="3.4" /><path d="M61.5 31.2h.01" /><path d="M34.5 42.4h.01" /><circle class="accent on" cx="43.5" cy="42.4" r="3.4" /><path d="M52.5 42.4h.01" /><path d="M61.5 42.4h.01" /><path d="M34.5 53.599999999999994h.01" /><path d="M43.5 53.599999999999994h.01" /><path d="M52.5 53.599999999999994h.01" /><path d="M61.5 53.599999999999994h.01" /><path d="M34.5 64.8h.01" /><circle class="accent on" cx="43.5" cy="64.8" r="3.4" /><path d="M52.5 64.8h.01" /><path d="M61.5 64.8h.01" /><path d="M34.5 76h.01" /><path d="M43.5 76h.01" /><path d="M52.5 76h.01" /><path d="M61.5 76h.01" /></svg>
<p class="kind"><b>Process FMEA</b> Random</p>
<h3>Particles contaminate the display</h3>
<p><b>Control:</b> Automatic dead pixel check</p>
<p><b>Reaction plan:</b> Sort out the part</p>
<p class="when">Takes effect in: <b>Running production</b></p>
</div>
<figcaption>Four failures, four points in time for effective actions</figcaption>
</figure>

Random failures during operation are covered by [FMEA-MSR](/en/fmea-msr). The handbook has no separate chapter for random failures in production. This makes it all the more important to identify them clearly in the process FMEA.

## What follows from this

- Actions against systematic failures belong in **process development**.
- Actions against random failures belong in **running production** and form the basis for the control plan.

## The rating

The detection table in the AIAG & VDA FMEA Handbook (2019) covers both the maturity of the detection method and the opportunity for detection. This allows the risks of process development and running production to be rated separately.

## Conclusion

The separation shows when an action must take effect and who is responsible for it. We facilitate process FMEAs using this approach. Read more on our [process FMEA](/en/prozess-fmea) page.
