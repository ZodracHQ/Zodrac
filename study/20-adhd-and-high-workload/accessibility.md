# Accessibility

The baseline everyone needs, including people with cognitive, visual, motor and reading differences.

## What the evidence says

- WCAG 2.2 adds requirements that matter here: alternatives to dragging, larger targets, consistent help, no repeated entry and sign-in without a memory test ([WCAG 2.2 additions](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)).
- W3C cognitive guidance sets eight objectives, among them helping users focus, avoiding reliance on memory, and supporting adaptation ([W3C COGA guidance 2021](https://www.w3.org/TR/coga-usable)).

## Limits

- The cognitive guidance is a Working Group Note, so meeting it is not a formal conformance claim.
- Meeting WCAG does not show that people with ADHD find a product usable.

## Product hypotheses

These are design ideas, not findings.

- Reduced motion, a plain theme and adjustable density will help a wider group than those who ask for them.

## Requirements

R-19, R-20. The target is WCAG 2.2 level AA, with the cognitive guidance applied as a design checklist. See [recommended product principles](./recommended-product-principles.md).

## How to measure

- Automated and manual WCAG 2.2 AA checks pass on every release.
- Every drag action has a button alternative.
- Sign-in works with a password manager and a passkey.
- Every core flow works by keyboard and screen reader, and from right to left for Arabic.
