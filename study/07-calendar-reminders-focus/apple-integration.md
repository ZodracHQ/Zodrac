# Apple Integration

Apple integration is a **critical requirement** set by the founder on 27 December 2026. This page says what is possible, what is not, and what that means for the order of work. Facts come from Apple's documentation and engineers unless marked otherwise. Nothing was tested on a device.

## The short answer

1. **Apple Reminders cannot be reached from a server or a web app.** Since iOS 13, upgraded iCloud lists no longer use CalDAV. Only an app installed on the person's Apple device can read and write them, through EventKit.
2. **Apple Calendar can be reached from a server today**, through CalDAV with an app-specific password.
3. **A web app can send iPhone notifications** once it is added to the Home Screen. It cannot promise an alarm that sounds through silent mode or Focus.
4. **A native iPhone app is therefore a requirement, not an option**, if Zodrac must sync Apple Reminders or offer alarms that cannot be missed. The web app can still come first.

This changes the earlier plan, which left the native app as a decision after the MVP. The recommended position is now: *build it after the web app has proven the core idea, and design for it from the first day.*

## What needs a native app

| Capability | Installed web app | Native app | Server alone |
| --- | --- | --- | --- |
| Read and write Apple Calendar | Through the server | Yes, EventKit | Yes, CalDAV with an app-specific password |
| Read and write Apple Reminders | **No** | Yes, EventKit | **No** for upgraded lists |
| Reminder subtasks, tags and sections | No | **No**, not offered by EventKit | No |
| Lock-screen notification | Yes, from iOS 16.4, after adding to the Home Screen | Yes | Sends it through web push or Apple's push service |
| Break through Focus | Not found for web push | Yes, time-sensitive level, if the person allows it | No |
| Alarm through silent mode | **No** | Yes, [Apple AlarmKit guide](https://developer.apple.com/documentation/alarmkit/scheduling-an-alarm-with-alarmkit.md), iOS 26 or later | No |
| Reminder with no network | **No**, a push needs a connection | Yes, scheduled on the device | No |
| Share sheet, widgets, Siri and shortcuts | No | Yes | No |
| Reliable background sync | No | Limited, and never guaranteed | Yes |
| Dependable local storage | At risk, see below | Yes | Yes |

## Apple Calendar

**On the server, CalDAV.** Apple's calendar service accepts standard CalDAV clients. The person creates an app-specific password in their Apple account and gives it to Zodrac ([Apple Support 121539: iCloud data in other apps](https://support.apple.com/en-us/121539)). It works for self-hosted servers and needs no Apple developer membership. Its costs: it is awkward to set up, it stops working when the person changes their main password, and it is a powerful secret that Zodrac must encrypt.

**A better sign-in may arrive.** Apple is running a pilot of OAuth 2.0 for iCloud Mail, Calendar and Contacts ([Apple forum: OAuth for iCloud, pilot](https://developer.apple.com/forums/thread/825772)). It needs a paid developer team, and whether a self-hosted web service would qualify is **not answered** in what was read. Zodrac should keep its sign-in method replaceable.

**On the device, EventKit.** The app asks for full access, or for write-only access if it only adds events ([Apple EKEventStore reference](https://developer.apple.com/documentation/eventkit/ekeventstore.md)). It is told that something changed, but not what, so it must read again and compare.

**Recommendation:** use CalDAV on the server as the single route for iCloud Calendar. It works on every platform and while the phone is off. Use EventKit for calendars that exist only on the phone. Never sync the same calendar by both routes, because that creates duplicates.

## Apple Reminders

- React Native can reach most of these fields through Expo's calendar library ([Expo Calendar](https://docs.expo.dev/versions/latest/sdk/calendar/)). Priority and change notices were not found there, so a small Swift module is needed.
- iCloud lists upgraded since iOS 13 left CalDAV ([BusyMac on Reminders and CalDAV](https://www.busymac.com/docs/faqs/112990-reminders-in-ios-13-and-macos-catalina-drops-support-for-caldav), a calendar vendor's account). [Tasks.org iCloud guide](https://tasks.org/docs/caldav_icloud) describes iCloud sync between Apple devices and offers no server interface.
- EventKit gives title, notes, dates, repeats, priority, alarms, location alarms, list and completion.
- An Apple engineer wrote in April 2026: "EventKit doesn't have an API that allows you to retrieve the subtask" ([Apple forum: sections and subtasks in EventKit](https://developer.apple.com/forums/thread/820848)). Tags and sections are not offered either ([Apple forum: tags in EventKit](https://developer.apple.com/forums/thread/858636)).

**What honest two-way sync looks like:**

| Field | Sync | Note |
| --- | --- | --- |
| Title, notes, due date, priority, completion | Both ways | |
| Repeats | Both ways, for simple rules | Complex rules stay in Zodrac and are shown as single dates |
| Location alarm | Both ways | |
| Zodrac's first step, estimate, source post, review date | Zodrac only | A link in the notes field opens the item |
| Subtasks, tags, sections | Not synced | The settings page must say so plainly |

**It runs only when the app runs.** A change made on a Mac reaches Zodrac when the iPhone app next wakes. Screens should show "Reminders last synced at 14:05" instead of promising immediate sync.

**Suggested default:** one chosen Reminders list acts as an inbox. "Hey Siri, remind me to..." then lands in Zodrac. Full two-way sync of other lists is a choice. This gives most of the value with the least risk. *(Proposal, not tested.)*

## Notifications an iPhone will deliver

| Method | Needs | Strength | Limits |
| --- | --- | --- | --- |
| Web push | Home Screen web app, iOS 16.4 or later | No App Store, no developer membership | Needs a network; asked for by a tap; every push must show something, or permission can be removed ([Apple: web push for web apps](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers.md)) |
| Declarative web push | iOS 18.4 or later | Works without a service worker | Same reach as web push |
| Local notification | Native app | Works offline, at an exact time | Must be scheduled in advance on that device |
| Time-sensitive | Native app and permission | Breaks through Focus | Should be rare ([Apple: time-sensitive notifications](https://developer.apple.com/documentation/usernotifications/unnotificationinterruptionlevel/timesensitive)) |
| AlarmKit alarm | Native app, iOS 26 or later | Sounds through silent mode and Focus; survives restart and force quit | Own permission; a limit on the number exists, but Apple does not publish it ([Apple forum: AlarmKit FAQ](https://developer.apple.com/forums/thread/797158)) |

**A server cannot create an alarm directly.** AlarmKit alarms cannot be scheduled from a notification extension ([Apple forum: AlarmKit from a push](https://developer.apple.com/forums/thread/863185)). The app must have synced and set the alarm beforehand. A critical reminder added on the web one hour ahead may therefore not become an alarm if the phone has not synced. Zodrac should show the state of each critical reminder: *set on iPhone* or *waiting for iPhone*.

A figure of 64 scheduled local notifications per app is widely repeated. It was not confirmed in the Apple pages read. The app should schedule only the next few days, which avoids the question.

### Recommended delivery chain

1. The server stores every reminder and remains the source of truth.
2. The app schedules the next days locally, as notifications or alarms.
3. The server sends a push at the time. The device drops it if the local one was shown.
4. If a critical reminder is not acknowledged, the server sends email or a second channel.

## Background sync

- Background pushes are not guaranteed. Apple advises no more than two or three an hour, gives about 30 seconds of work, and drops them after a force quit ([Apple: background updates](https://developer.apple.com/documentation/usernotifications/pushing-background-updates-to-your-app.md)).
- No method guarantees a periodic run ([Apple forum: iOS background limits](https://developer.apple.com/forums/thread/685525)).
- So **nothing critical may depend on background sync**. It improves freshness. The delivery chain must work without it.

## Limits of the web app on iPhone

| Limit | Effect on Zodrac | Response |
| --- | --- | --- |
| Safari can delete script-written storage after seven days without interaction ([MDN: storage limits and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)). Whether Home Screen apps are exempt is not stated there | Unsent posts could be lost | Send quickly; show unsent items; ask for persistent storage; test it early |
| No share sheet entry | Slower capture from other apps | Email and bot capture; an Apple Shortcut that calls the Zodrac API; later the native share sheet |
| No silent push | No background refresh | Refresh on open |
| Push payload of 4 KB | Short text only | Send an ID and a private title |
| Must be added to the Home Screen by hand | Many people will miss this step | Guided setup with a test notification |

## Conflicts

Follows the [calendar conflict rules](./calendar-sync.md#conflict-rules), with three additions:

- Keep a three-way record: last synced value, Apple's value and Zodrac's value. Without the first, a deletion looks like a new item on the other side.
- A deletion in Apple Reminders moves the Zodrac task to its 30-day trash. It never erases the source post.
- EventKit item identifiers can change after a full sync. Store the external identifier and match on list, title and creation time as a fallback. *(Design judgment to verify on a device.)*

## App Store rules that shape the product

- An app must be more than a repackaged website, must not require push to work, and must not send sensitive content in push messages ([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)).
- The person must be told, and must agree, before personal data goes to an outside AI service. This matches Zodrac's own [privacy rules](../14-security-and-privacy/#privacy-rules).
- Selling digital features inside the app involves Apple's in-app purchase rules, with regional exceptions. Get advice before planning a paid tier.
- A paid Apple developer membership is needed to publish. **No paid service has been started.**

## Self-hosting and Apple's push service

Native push goes through Apple with keys that belong to the app's publisher. A self-hosted server cannot hold those keys safely. Options:

| Option | For | Against |
| --- | --- | --- |
| **A small relay run by the project that forwards only an encrypted ID (recommended)** | Simple for people; the relay sees no content | One hosted service to run for ten years |
| Local notifications and alarms only | No central service | Changes made elsewhere arrive late |
| Each owner builds their own app | Full independence | Needs a developer membership each; realistic for very few |
| Web push from each server | Needs nothing central | Web app limits apply |

Offer the relay as a default that can be turned off, with web push and local scheduling as the fallback.

## Order of work

| Step | Phase | Needs a native app? |
| --- | --- | --- |
| Read any calendar by iCal link | MVP | No |
| Web push with guided setup and test | MVP | No |
| Apple Shortcut for capture | MVP | No |
| Two-way iCloud Calendar by CalDAV | V1 | No |
| iPhone app: capture, share sheet, Now, local reminders | V1 | Yes |
| Reminders inbox list, one way in | V1 | Yes |
| Critical alarms with AlarmKit | V1 | Yes |
| Two-way Reminders lists, widgets, Live Activity for focus | V2 | Yes |

## To test on real devices before committing

1. Does a Home Screen web app keep its storage after three weeks unused?
2. How often do web pushes arrive late, or not at all, over two weeks?
3. How quickly does a Reminders change on a Mac reach the iPhone app in the background?
4. Which repeat rules survive a round trip through EventKit?
5. What is the real AlarmKit limit?

These need devices and small test programs, so they wait for approval of the proof stage.
