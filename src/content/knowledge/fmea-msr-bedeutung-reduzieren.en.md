---
title: Can severity be reduced in FMEA-MSR?
description: The system detects a fault and responds. Does that make the failure effect less severe? What the handbook allows and why our approach is stricter.
topic: FMEA-MSR
order: 4
---
Our answer is no. Severity (S) describes how serious the original failure effect is. Even good monitoring does not change that.

In practice, severity is nevertheless often downgraded as soon as a system detects faults. Some FMEA software does this automatically, without anyone verifying the actual detection performance.

## What the handbook allows

The AIAG and VDA FMEA Handbook (2019) contains exactly one exception. Only with a rating of M = 1 does the mitigated failure effect count for the action priority instead of the original one. All of these conditions must be met:

- The system always detects the fault automatically.
- Diagnostic coverage is significantly greater than 99.9%.
- The system always responds automatically and within the fault handling time interval.

With any poorer M rating, the original failure effect remains decisive.

## Our approach

We do not use this exception either. Severity always remains unchanged. Risk reduction is shown in two other places:

- in the quality of the monitoring, that is, in the M rating
- in a system response that is demonstrably effective and appropriate

## An example

An excessive supply voltage causes false signals in a safety-related component. If the system detects the fault and responds correctly, the risk decreases. The potential effect of false signals, however, remains just as severe.

## What can go wrong when severity is downgraded

- The true criticality is no longer visible in the analysis.
- The requirements for monitoring are too weak.
- Special characteristics are overlooked.

## Which faults should be considered

ISO 26262 focuses on safety-related electrical and electronic systems. We recommend considering all random faults during operation in FMEA-MSR. This includes mechanical faults such as leakage, and faults without safety relevance, for example an unstable display.

## Questions for your FMEA-MSR

- Does your software downgrade severity automatically?
- Is the diagnostic coverage proven or only estimated?
- Is there evidence that the system responds in time?
- Is the original failure effect still documented?

## Conclusion

Good monitoring reduces the risk, not the severity of the effect. Keeping the two apart shows how much depends on the monitoring. Read more on our [FMEA-MSR](/en/fmea-msr) page.
