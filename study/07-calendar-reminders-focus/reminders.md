# Reminders

## Delivery levels

| Level | Behavior | Example |
| --- | --- | --- |
| Quiet | Visible in the app only | Resting items |
| Digest (default) | Grouped at times the person picks; three a day to start | "Two things for this afternoon" |
| At the time | Sent alone, at the moment | A call at 14:00 |
| Critical | Repeats until acknowledged, on more than one channel | Medication or school pickup, chosen by the person |

Three digests a day follows the pattern that worked in [Fitz et al. 2019](https://static1.squarespace.com/static/57a40c19414fb54f51f8095f/t/685daca461a93c25f5b3dabe/1750969509917/2019+Fitz+Batching.pdf). The same study found that total silence raised anxiety, so digests are on by default.

Zodrac is not a safety system. The interface should say that critical reminders depend on the phone, network and server, and that a second alarm is wise for medicine.

## Triggers

Time, time before an event including travel, place, "when I open my laptop", another task finishing, and someone not replying. The MVP needs time and event triggers only. Location is sensitive and should be evaluated on the device.

## Tone

- State the next step: "Send the invoice. The file is attached."
- Never state a failure: avoid "You missed 4 tasks".
- After three ignored reminders, ask one question: "Move it, make it smaller, or let it rest?"

## Platform limits

- On iPhone and iPad, web push works only after the web app is added to the Home Screen, and permission must follow a tap ([WebKit: Web Push on iOS](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)).
- Declarative Web Push can show a notification without a service worker, which makes delivery more dependable on recent Apple systems ([WebKit: Declarative Web Push](https://webkit.org/blog/16535/meet-declarative-web-push/)).
- iPhone web apps cannot receive items from the share sheet ([tududi PWA docs](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/15-pwa.md)), which also affects quick capture.
- A web app cannot promise exact alarms on every phone. If critical reminders prove central in testing, a native app becomes necessary. This is a key architecture question.
- Email and a self-hosted push service are useful fallbacks.

## Reliability

- Reminders are stored on the server with a due time and a delivery record.
- A restart sends anything missed in the last hour once, and lists older ones in the next digest.
- Each reminder has a unique key, so retries do not send it twice.
- The settings page shows the last successful delivery for each device, with a test button.
