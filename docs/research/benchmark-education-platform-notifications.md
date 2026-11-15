# Benchmark: education platform notifications

Research for issue #5, child of map #4 (Notification system). Gathered 2026-11-14.

**Question.** What do enterprise education platforms notify on? For each: which events, who receives them, default channels, default on/off, digests and batching, the preference controls offered, and which notifications users cannot turn off. Which common patterns and outliers should a v1 Cadence event list follow?

**Terms.** This note uses Cadence's glossary: Student, Instructor, Platform Admin, Team Admin, Enrollment, Notification. A platform's own role names appear only in quotes or in the "platform term" column.

**Sources.** Primary sources only: vendor source code where it exists (Canvas, Moodle, Open edX are open source), otherwise the vendor's own help centre. Where only a secondary source was reachable, the claim is marked *(secondary)*.

---

## 1. Platform by platform

### Canvas LMS (Instructure)

Canvas has the most detailed model, and its defaults are in the source code.

**Channels.** Email, push (mobile app), plus SMS/other "contact methods". In-app: the Recent Activity stream and Inbox. Notifications only reach *confirmed* contact methods. Push supports only "right away" or "off": no daily or weekly push. [S1]

**Frequency per category.** "Notify immediately", "Daily summary", "Weekly summary", "Notifications off". Immediate notifications "may be delayed by up to one hour in case an instructor makes additional changes, which prevents you from being spammed". The daily and weekly delivery times appear in a banner on the settings page. [S1]

**Default frequency by category** (`Notification#default_frequency`, [S2]):

| Default | Categories |
| --- | --- |
| Immediately | Announcement, Grading (grade entered or changed), Invitation, Conversation Message (Inbox), Added To Conversation, DiscussionMention, Appointment Availability / Signups / Cancelations, Account Notification (institution-wide), Recording Ready, Registration, Migration, Reported Reply |
| Daily | DiscussionEntry (reply on a subscribed topic), Submission Comment, Late Grading, Membership Update, Reminder, Other, Content Link Error |
| Weekly | Due Date (assignment due date changed), Grading Policies |
| Never (off) | **Course Content** (page, quiz or assignment content changed), Files, Discussion (new topic), Calendar, All Submissions, Announcement Created By You, Announcement Reply, Conversation Created, Student Appointment Signups |

A Platform-Admin-level setting can start a user with everything off (`default_notifications_disabled?` returns "never" for all) [S2].

**Recipients.** Some categories go only to Instructors ("Instructor and Admin only": All Submissions, Late Grading, Student Appointment Signups, Content Link Error, Blueprint, Other). `relevant_to_user?` hides All Submissions and Late Grading from anyone without a teacher or TA enrollment [S2]. "Submission Comment" goes both ways: the student-facing type and a separate "Submission Comment For Teacher" type [S2].

**Controls.** Per category × per contact method (channel). Account-level settings apply to all courses. Per course, a Student can override any category, and an "Enable Notifications" toggle turns off every notification for that course. Once a category is changed in a course, the course setting wins over the account setting [S1, S3].

**Cannot turn off.** `NON_CONFIGURABLE_TYPES = Migration Registration Summaries Alert` are not shown in preferences [S2]. Registration (account confirmation, password) and the summary emails themselves are system mail. The guide also says "Unsupported notification types … You cannot manage unsupported notifications" [S1]. Registration and Migration are not "summarizable", so they never go into a digest [S2].

### Moodle

**Channels ("outputs").** Web (bell menu), Email, Mobile (Moodle app, "airnotifier"), SMS (assignments only, needs a gateway). Web and email are on by default; "SMS and mobile notifications are off by default and need to be configured first" [S4].

**Defaults.** Each notification type ("message provider") declares a default per output in code. Nearly every core provider is `MESSAGE_PERMITTED + MESSAGE_DEFAULT_ENABLED` on popup and email, and often mobile: on by default, user can change [S5]. Examples: course content updated, course completed, badge awarded, grade notifications, enrolment welcome message, forum posts, forum digests, assignment notifications, assignment due soon / overdue / due digest [S5, S6, S7].

**Events and recipients** [S4]:

- Assignment: Instructors get submissions and overdue submissions. Students get grade or feedback, "due in 7 days", "due in 48 hours", overdue.
- Quiz: Instructors get submissions. Students get submission confirmation, overdue warning, graded attempt, and "opens soon" 48 hours ahead.
- Forum: posts in subscribed forums and digests.
- System: personal messages, badges, course completion, **course content changes**, plus site updates and errors for Platform-Admin-level users only (`capability => moodle/site:config`) [S5].

**Lesson-change notifications are opt-in per edit.** "Course content changes" (`coursecontentupdated`) only fires when the Instructor ticks "Send content change notification" while saving an activity. The box resets on every edit *(secondary: university guides, Moodle tracker MDL-80803)* [S8].

**Controls.** A Student sets preferences per notification type × per output [S4]. A Platform Admin sets site defaults and can **lock** a type: "If a notification type is locked, users cannot change it" [S4]. In code, `MESSAGE_FORCED` locks an output on. Example: scheduled report emails force email [S5].

**Forced subscriptions.** Each forum has a subscription mode: Optional, "Forced subscription – Everyone is subscribed and cannot unsubscribe", Auto (subscribed but can leave), or Disabled [S9]. The course Announcements forum defaults to forced (`forum_announcementsubscription = FORUM_FORCESUBSCRIBE`) [S10]. **Instructor announcements are effectively mandatory** in a default Moodle course.

**Batching.** Forum posts go out about 30 minutes after posting, the edit window. An Instructor can skip the delay [S11]. Forum digests are daily at `digestmailtime`, default 17:00 [S10]. Digest type (none, complete, subjects) is a per-user forum preference [S4]. Assignments have a separate "due digest" provider [S7]. In 5.x, new-login notifications are forced on for web, email and mobile on new installs [S4].

### Open edX

**Channels.** Web tray (bell) and email. Push is not covered in the learner docs [S12].

**Cadence options.** Email "Immediately", "Daily" (past 24 h), "Weekly" (past 7 days), "Never". Each summary shows at most 5 notifications per area [S12]. Daily digest at 17:00 UTC, weekly on Monday 17:00 UTC. Immediate emails are buffered: after the first, others within 15 minutes are grouped [S13].

**Defaults** [S12]:

| Activity | Recipient | Tray | Email |
| --- | --- | --- | --- |
| Activity on posts you authored or follow | Student / Instructor | On | Daily |
| Reported content | Instructor (moderators) | On | Daily |
| New discussion posts / new question posts | all | Off | Off |
| New posts from instructors | Student | On | Daily |
| Course updates | Student | On | Daily |
| Essay grade received | Student | On | Daily |
| New ORA submission for staff grading | Instructor | On | Daily |
| Peer/self review reminders | Student | On | Daily |

**Controls.** Per activity type × channel × cadence at account level [S12]. Separately, a per-course "Course emails are on" toggle covers bulk emails from the course team [S14]. One-click unsubscribe in any notification email turns off *all* notification email [S12].

**Mandatory.** An operator can mark channels `non_editable` per notification type, so Students cannot change them [S13].

### Coursera

Coursera's help centre is JS-rendered and could not be fetched. These points come from search-indexed text of its own articles *(partially verified)*.

- One "Communication Preferences" page with categories: communication from Coursera (surveys, recommendations), **communication about courses you are enrolled in (announcements, reminders, discussion forum notifications)**, and partner or degree-partner categories. An "Opt-out of all Coursera emails" box sits at the top [S15].
- Forum emails work by following a thread ("Follow" / "Unfollow"). Course-level preferences also exist [S16].
- Granularity is coarse: by category, not by event. Course reminders and announcements are one bucket.

### Teachable

**Instructor-side ("admin") notifications.** Each recipient toggles their own under Settings > Notifications. On/off only; no digest and no per-course control is documented [S17]:

- Enrollment (owners, authors, affiliates): new Student joins the school; paid enrollment; free enrollment.
- **Comments** (owners, authors): comment needs moderation; **new comment in one of your courses**; reply in a thread you commented in; reply to your comment. The email shows the Student, course, lesson and a reply link [S18].
- Subscriptions (owners only): payment failure or cancellation for non-payment; Student cancels.

**Student-side emails.** The school owner toggles these for *all* Students under Emails > Settings: certificate of completion, **comments** (new comment in a lecture discussion they're part of), **drip content** (new section unlocks), automatic unenrollment when access expires, free product receipt, double opt-in [S17].

**Student controls.** A Student can opt out of comment notifications and of promotional emails sent by the school. "Other emails cannot be opted-out of" by the Student [S19]. Only the school owner can switch those off, for everyone [S19].

**Channel.** Email only. No in-app feed is documented.

### Thinkific

**Instructor-side ("Admin") notifications.** Each Site Owner or Site Admin sets their own. All are on by default for new Site Admins [S20]. They cover: new sign-up, new order, payout, new lead, subscription cancelled or failed; **community** new posts; **assignment submission**; **discussion new post** and **discussion reply**; new review. Course Admins (the closest match to a Cadence Instructor) have no settings of their own. They get only discussion posts, discussion replies and assignment submissions for their own courses, and that follows the Site Owner's toggles [S20].

**Student emails** (Site Admin toggles, site-wide): site welcome, weekly reminder, discussion replies, receipts, course or bundle or community welcome, course completion, incomplete-purchase reminder, upcoming payment reminder, Get Started reminder [S20]. Get Started is **off by default**: a one-off nudge if there is no progress 48 hours after the first Enrollment [S21]. The weekly reminder is opt-in by the Site Admin, sent Sundays 03:00–05:00 UTC, as one email listing all incomplete courses with % complete [S22].

**Student controls.** A Student can turn off only the weekly reminder, replies to their discussion posts, and community activity [S23]. **"It is not possible to turn off the web app, in-app, or push notifications."** [S23]

**Cannot turn off** (marked so in [S20]): digital download emails, coaching or webinar access emails, webinar reminders 24 hours ahead, failed-payment notices, free-trial-ending reminders.

**No content-change notification.** "students do not receive an automated email notification when a course is published or if new content is added to an existing course". Instructors are pointed at bulk email or apps instead [S24].

**Communities** use four channels (email, web bell, mobile, push). "1:many" events (admin post, @space) go to web, mobile and push only, **never email**. "1:1" events (mentions, replies, comments on your post, activity on followed posts) go to all channels [S25].

### Blackboard Learn Ultra (Anthology)

- **Channels.** Activity stream (in-app), email, push [S26].
- **Email frequency.** Individual emails or a **daily digest**, at an institution-set time [S26].
- **Always on.** Due dates, grades and feedback *always appear in the stream*. Push due-date reminders always arrive one day before the due date and can't be turned off [S26].
- **Announcements bypass preferences.** "Emails about Ultra announcements are always sent and aren't controlled by the global notification settings" [S27].
- **Scope.** Settings are global across courses. No per-course control is documented [S26].

### LinkedIn Learning (enterprise)

- The organisation's admins (the Team Admin analogue) control every Student email: activation and welcome, binding reminders, weekly "engage" suggestions, and organisation communications. All are **on by default**. **Students can't turn them off individually** [S28].
- Admin emails cover new-admin and curator invites, a monthly curator engagement report, and a monthly low-activation reminder sent only when activation is below 50% [S28].

### D2L Brightspace *(secondary only)*

The official KB could not be fetched. University guides describe per-type "instant notifications" by email (SMS was retired in 2024), plus a "Summary of Activity" digest set to Never, Daily or Weekly with a chosen time. Some guides say weekly is the default. Courses can be excluded from the digest [S29].

---

## 2. Cross-platform comparison

| | Canvas | Moodle | Open edX | Coursera | Teachable | Thinkific | Blackboard |
| --- | --- | --- | --- | --- | --- | --- | --- |
| In-app feed | Yes | Yes (bell) | Yes (tray) | n/a | No | Yes (bell, community) | Yes (stream) |
| Email | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Push | Immediate only | Optional | – | app | – | Community | Yes |
| Digest | Daily/weekly per category | Forum and assignment daily digest | Daily/weekly per type | – | – | Weekly progress reminder | Daily digest |
| Per event | Yes | Yes | Yes | No (category) | Partly | Partly | Yes |
| Per channel | Yes | Yes | Yes | No | No | No | Yes |
| Per course | Yes (override and mute) | Per forum subscription | Course-email toggle | Partly | No | No | No |
| Content-change notice to Students | Off by default | Opt-in per edit by Instructor | Course updates: on, daily | Announcements/reminders on | Drip unlock only | None | New content (email/push) |
| Student comment/post → Instructor | Submission Comment: daily | Forum subscriptions | Reported content; ORA submission | – | **New comment in your course: toggle** | **Discussion post/reply: on** | – |
| Mandatory items | Registration, system | Locked types; forced announcements forum | `non_editable` channels | Account mail (assumed) | All non-comment automated mail | Payment, event access; all in-app/push | Announcements email; due-date stream and push |

---

## 3. Common patterns

1. **The in-app feed is the always-on baseline. Email is the channel people tune.** Moodle, Open edX, Thinkific and Blackboard all keep in-app on by default, and Thinkific and Blackboard don't let it be turned off. Preferences mostly govern email. This matches Cadence's own definition of a Notification: in the feed, and possibly also by email.
2. **Per event type × per channel is the norm** in the LMSs (Canvas, Moodle, Open edX, Blackboard). Course-sellers (Teachable, Thinkific, LinkedIn Learning) offer few Student-facing toggles and leave most control with the school owner or admin.
3. **Event families recur everywhere:** course announcements from the Instructor; content changes or new content; discussion or comment activity (replies to you, mentions, threads you follow); submissions and grading; due-date reminders; enrollment, welcome and completion; account and billing.
4. **Default on: direct, personal events.** Replies to you, mentions, grades or feedback, Instructor announcements, Inbox messages. Canvas sends these immediately; Open edX in a daily email.
5. **Default off or digested: broad, high-volume events.** All new discussion posts (off in Canvas and Open edX), every content change (off in Canvas), files, calendar. When on, the most common cadence is a daily summary (Canvas daily, Open edX daily, Moodle forum digest 17:00, Blackboard daily digest).
6. **Batching and debouncing.** Canvas holds immediate notifications up to 1 hour so repeated Instructor edits merge. Moodle waits 30 minutes for the edit window. Open edX groups emails within 15 minutes. Repeated edits to the same lesson should become one Notification.
7. **Instructor-side defaults are "on" for engagement from Students.** Thinkific turns on discussion posts, replies and assignment submissions for every new Site Admin. Teachable offers "new comment in one of your courses". Canvas sends Submission Comment (daily). An Instructor running many courses will want a digest or per-course control.
8. **What users can't turn off:** account and security mail (registration, password, login alerts); billing and payment mail; Instructor announcements (Moodle forced forum, Blackboard email); and in some products the in-app feed itself (Thinkific).

## 4. Outliers

- **Canvas defaults Course Content changes to off**, while **Open edX defaults Course updates to on (daily)** and **Moodle makes it a per-edit Instructor choice**. Thinkific has no content-change notification at all. No platform agrees on lesson changes, Cadence's first fixed event. Moodle's per-edit "notify Students of this change" box is the most distinctive answer.
- **Thinkific never sends email for 1:many community events**: in-app, mobile and push only. Email is kept for 1:1 events.
- **LinkedIn Learning and Teachable leave Students almost no control.** The organisation or school owner decides, and their switch applies to everyone.
- **Canvas per-course mute** (turn off every notification for one course) and per-course overrides are rare. Most others are account-wide only.
- **Blackboard forces due-date and grade items into the stream**, and announcements bypass preferences altogether.
- **Canvas immediate push only.** Push is never digested.

## 5. Recommendation for a Cadence v1 event list

Based on the patterns above. In-app is always on for every v1 event, so the feed is the record. Email is the only toggle.

| # | Event | Recipient | In-app | Email default | Batching | Can turn off? |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Lesson changed** on a course the Student has an Enrollment on (fixed starting event) | Student (every current Enrollment; not Lapsed) | On | **Off** (Canvas) or daily digest (Open edX). Lean off | Merge repeated edits to one lesson within ~1 h (Canvas, Moodle, Open edX) | Email yes; in-app no |
| 2 | **Student commented** on a lesson (fixed starting event) | Instructor of the course | On | **On** (Thinkific, Teachable) | Consider a daily digest option for busy Instructors | Email yes |
| 3 | **Reply to your comment** | Student or Instructor who wrote the comment | On | On | Immediate | Email yes |
| 4 | **New lesson / section published** on an enrolled course | Student | On | Off or digest | Same debounce as #1 | Email yes |
| 5 | **Enrollment created** (purchase or Claimed Seat): welcome | Student | On | On | – | Treat as transactional |
| 6 | **Student enrolled** on your course | Instructor | On | Off (Teachable and Thinkific offer it as a toggle) | Digest candidate | Email yes |
| 7 | **Seat claimed** on a Team Licence | Team Admin | On | On | – | Email yes |
| 8 | **Refund Request opened** | Platform Admin | On | On | – | Email yes |
| 9 | **Refund Request decided** (approved / declined) | buyer (Student or Team Admin) | On | **On** | – | **No** (transactional, like Thinkific's payment mail) |

**Typically mandatory** (do not offer an off switch): account and security mail, purchase receipts and Refund outcomes (billing), and the in-app feed itself. Instructor announcements are mandatory in Moodle and Blackboard. If Cadence adds announcements later, decide then whether to follow that.

**Defer from v1:** due-date reminders and progress nudges (Thinkific's weekly reminder and Get Started are opt-in even there). Also defer per-course mute (Canvas only) and push.

**Preference model for v1:** a per-event email on/off toggle at account level, as in Canvas, Moodle and Open edX, with the defaults above. A daily-digest option and per-course overrides can follow. Every LMS that has them added them as a second layer.

---

## Sources

- [S1] Instructure, "How do I manage my Canvas notification settings?" (Student Guide). https://community.instructure.com/t5/Student-Guide/How-do-I-set-my-Canvas-notification-preferences-as-a-student/ta-p/434
- [S2] instructure/canvas-lms, `app/models/notification.rb` (master): `default_frequency`, `NON_CONFIGURABLE_TYPES`, `ALLOWED_PUSH_NOTIFICATION_*`, `category_description`, `relevant_to_user?`. https://github.com/instructure/canvas-lms/blob/master/app/models/notification.rb
- [S3] Instructure, "How do I manage notifications for a single course?" https://community.instructure.com/en/kb/articles/662905-how-do-i-manage-notifications-for-a-single-course
- [S4] Moodle Docs 5.3, "Notifications". https://docs.moodle.org/503/en/Notifications
- [S5] moodle/moodle, `lib/db/messages.php` (MOODLE_405_STABLE). https://github.com/moodle/moodle/blob/MOODLE_405_STABLE/lib/db/messages.php
- [S6] moodle/moodle, `mod/forum/db/messages.php`. https://github.com/moodle/moodle/blob/MOODLE_405_STABLE/mod/forum/db/messages.php
- [S7] moodle/moodle, `mod/assign/db/messages.php`. https://github.com/moodle/moodle/blob/MOODLE_405_STABLE/mod/assign/db/messages.php
- [S8] *(secondary)* AAU, "Notifications about new and changed activities", https://www.en.its.aau.dk/instructions/moodle/notifications-about-new-and-changed-activities; Moodle tracker MDL-80803, https://tracker-old.moodle.org/browse/MDL-80803
- [S9] moodle/moodle, `mod/forum/lang/en/forum.php`, `subscriptionmode_help`, `forcesubscribed_help`. https://github.com/moodle/moodle/blob/MOODLE_405_STABLE/mod/forum/lang/en/forum.php
- [S10] moodle/moodle, `mod/forum/settings.php`: `digestmailtime` default 17, `forum_announcementsubscription` default `FORUM_FORCESUBSCRIBE`. https://github.com/moodle/moodle/blob/MOODLE_405_STABLE/mod/forum/settings.php
- [S11] Moodle Docs 5.3, "Using Forum" / "Forum settings". https://docs.moodle.org/503/en/Using_Forum, https://docs.moodle.org/503/en/Forum_settings
- [S12] Open edX Docs, "Notifications & Preferences" (learners). https://docs.openedx.org/en/latest/learners/sfd_notifications/index.html
- [S13] Open edX Docs, "Enable Notifications" (site ops). https://docs.openedx.org/en/latest/site_ops/how-tos/enable_notifications.html
- [S14] Open edX Docs, "Update Course-Specific Settings". https://docs.openedx.org/en/latest/learners/how-tos/update_course_specific_settings.html
- [S15] Coursera Help Center, "Check and update your email communication preferences" (search-indexed text; page is JS-rendered). https://www.coursera.support/s/article/learner-000001611
- [S16] Coursera Help Center, "Change email settings for the forums" (search-indexed text). https://www.coursera.support/s/article/learner-000001272
- [S17] Teachable, "Email notifications". https://support.teachable.com/en/articles/11682445-email-notifications
- [S18] Teachable, "Course comments". https://support.teachable.com/en/articles/11682464-course-comments
- [S19] Teachable, "Email opt-in / opt-out". https://support.teachable.com/en/articles/11682447-email-opt-in-opt-out
- [S20] Thinkific, "Automated Email Notifications". https://support.thinkific.com/hc/en-us/articles/360039095614
- [S21] Thinkific, "Introducing Get Started Reminder". https://support.thinkific.com/hc/en-us/articles/43426197340823
- [S22] Thinkific, "Weekly Reminder Emails". https://support.thinkific.com/hc/en-us/articles/360030717833
- [S23] Thinkific, "How can students turn off or unsubscribe from email notifications?" https://support.thinkific.com/hc/en-us/articles/360039099054
- [S24] Thinkific, "How do I notify students about course updates?" https://support.thinkific.com/hc/en-us/articles/360051972413
- [S25] Thinkific, "How Do Community Notifications Work?" https://support.thinkific.com/hc/en-us/articles/7300696848407
- [S26] Anthology, Blackboard student help, "Notifications". https://help.anthology.com/blackboard/student/en/getting-started/your-account/notifications.html
- [S27] Blackboard Help, "Send course announcement by email". https://help.blackboard.com/node/34236
- [S28] LinkedIn Learning Help, "Manage the emails learners and admins receive from Learning". https://www.linkedin.com/help/learning/answer/117247
- [S29] *(secondary)* Carleton University, "Customizing notification settings" (Brightspace). https://carleton.ca/brightspace/students/customizing-notification-settings

**Gaps.** Coursera's help centre and D2L's KB could not be fetched directly. Their rows rest on indexed text or university guides. Instructure's "Canvas Notifications" resource PDF (the full trigger and default list) could not be fetched; the source code in [S2] stands in for it.
