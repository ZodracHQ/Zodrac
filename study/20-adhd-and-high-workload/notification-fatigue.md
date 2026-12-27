# Notification Fatigue

When so many alerts arrive that people ignore or disable all of them.

## What the evidence says

- Three batches a day improved self-reported attention, stress and mood. Hourly batches did almost nothing, and silence raised anxiety ([Fitz et al. 2019](https://static1.squarespace.com/static/57a40c19414fb54f51f8095f/t/685daca461a93c25f5b3dabe/1750969509917/2019+Fitz+Batching.pdf)).
- People use reminders more than is optimal when setting them is easy ([Gilbert et al. 2023](https://samgilbert.net/pubs/Gilbert2023PsychonomicBulletin.pdf)).
- W3C guidance recommends limiting interruptions and letting users control them ([W3C COGA guidance 2021](https://www.w3.org/TR/coga-usable)).

## Limits

- The notification study ran for two weeks after a one-week baseline, so long-term effects are unknown.
- Batching is unsafe for medicine, travel or a child's pickup time.

## Product hypotheses

These are design ideas, not findings.

- Two levels, "at the time" and "in the next digest", will be understood without explanation.
- A reminder ignored three times should change form or ask one question, instead of repeating.

## Requirements

R-12, R-13, R-20. See [recommended product principles](./recommended-product-principles.md).

## How to measure

- Reminders acted on within one hour: over 60%.
- Users who disable all notifications in the first month: under 10%.
- Critical reminders delivered on time in system tests: over 99%.
