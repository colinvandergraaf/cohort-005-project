# What education platforms notify on

Date: 2026-11-14

**Question.** What do Canvas LMS, Moodle, Coursera, Teachable, Thinkific, Blackboard Learn Ultra, D2L Brightspace, Udemy and Kajabi send notifications about? For each: which events, who receives them, over which channels, the defaults, digests, preference controls, and which notifications users cannot turn off. Then: what should Cadence's v1 notifications look like?

**Answer.** Every platform notifies on announcements, discussion/comment replies and grading. None of them notifies learners of content *edits* by default:
- Canvas's "Course Content" notification defaults to Off and only fires if the editor ticks "notify users that this content has changed".
- Moodle and Brightspace use a similar per-edit tickbox.
- Course-creator platforms (Teachable, Thinkific, Kajabi) send no "content changed" message at all. They notify only on drip unlocks or on a manual announcement.

Replies to your own post notify you on every platform that documents this. LMSs default discussion-reply email to a daily digest or a 30-minute delayed send, never one email per edit. Per-event × per-channel controls are standard. Canvas, Brightspace, Coursera and Udemy also let the learner mute or override per course. Things users can't turn off fall into three groups:
- Transactional or security email: Kajabi, Udemy, Moodle's forced "new login".
- In-app activity streams: Canvas, Blackboard, Thinkific community.
- Admin-locked types: Moodle "locked", Blackboard due dates.

Concluded or unenrolled learners stop getting course notifications on Canvas, Moodle and Brightspace Pulse.

> **Source caveats.**
> - community.canvaslms.com now redirects to community.instructure.com, and help.blackboard.com to help.anthology.com. Both are still first-party, and the final URLs are cited.
> - Udemy and Thinkific help centres returned HTTP 403 to automated fetches, and Coursera's help centre (now www.coursera.support) needs JavaScript. Facts for those three come from search-engine excerpts of the official pages and were not read in full.

## Comparison

| Platform | Key events | Recipients | Default channels | Digest / batching | Preference granularity | Can't turn off |
|---|---|---|---|---|---|---|
| Canvas | Announcement, due date, grading, discussion new reply/mention, content change (opt-in by editor), inbox, invitations, admin alerts | Student, Instructor, Admin, Observer | Email + push (subset). SMS retired except MFA | Per event: Immediately / Daily (~6pm) / Weekly / Off. Built-in delays of 2–60 min while editing | Per event × per channel (each email + push), per-course override and per-course on/off | Activity Stream. Admin can suppress all notifications account-wide |
| Moodle | Assignment/quiz submissions and grades, due-soon, forum posts, forum digests, "course content changes", enrolment expiry, new login, badges | Student, Teacher, Admin | Web (popup) + email on by default. Mobile and SMS optional | Forum: none / complete daily / subjects daily. About 30 min edit delay before forum mail | Per notification × per output, per forum and per discussion subscription | Admin-"locked" types. Forced forum subscription. New-login forced on (5.3+) |
| Blackboard Ultra | Announcements, new content, grades/feedback, discussions, messages, due dates, course availability | Student, Instructor, Admin | Activity stream + email + push. SMS legacy only | Email right away or one daily digest at an institution-set time | Per type × per channel, applying to all courses | Stream due dates/grades, due-date push, announcement emails, the activity page itself |
| D2L Brightspace | Announcements (new/updated), content created/updated, grades, discussion replies and mentions, due-date reminders | Learner, Instructor, Admin, Parent (weekly) | Alert bell, email, Pulse push. SMS off by default | Summary of Activity: Daily (org default) / Weekly / Never | Per tool × per channel, per-course exclusion, per-course announcement opt-in | Not documented |
| Coursera | Course announcements, reminders, forum notifications, partner email | Learner | Email | Not documented | Category toggles, per-post follow, per-course "Course Preferences" (inferred) | Not documented |
| Udemy | Instructor announcements, educational announcements; for the instructor: Q&A, reviews, DMs, new-student digest | Student, Instructor | Email + instructor push | Instructor Daily Q&A Digest and New Student & Review Daily Digest. Push morning/evening | Category toggles. Per-course "New announcements emails" (Student) and per-course Q&A digest (Instructor) | Transactional email, Q&A reply notifications, DM notifications |
| Teachable | Enrolment, comments (new/moderation/thread/reply), subscription billing, drip unlock, certificate, access expiry, free receipt | Owner/Author, Student | Email. iOS push for drip | Not documented | Each admin picks own alerts. Owner toggles student emails school-wide. Student comment opt-in | Some emails "regardless of opt-in" (unnamed) |
| Thinkific | New order, discussion reply, weekly reminder, community activity, DMs, failed payment | Site Owner/Admin, Course Admin, Student | Email. In-app bell and push (community/app) | Weekly reminder (Sun). Community weekly digest (Tue, off by default). DM email every 6 h | Owner toggles per email type. Student opts out of 3 categories. Per-post unfollow | Downloads/webinar/failed-payment/trial-end emails. Community in-app and push |
| Kajabi | Comments/replies, drip unlock, announcements, mentions, purchases, payments, community | Owner/Admin, Customer, Community member | Email. Community: email + in-app + push | Community weekly digest (Thu) | Customers: 5 email categories. Community: per feature × channel, All/Mentions/Muted | Account & security emails. Purchase/access system emails |

## Canvas LMS

- **Frequencies.** Four options per event: Notify immediately, Daily Summary (about 6pm in the user's time zone), Weekly Summary, Off ([Canvas Notifications](https://community.instructure.com/en/kb/articles/387041-canvas-notifications)).
- **Built-in delays.** "Immediate" notifications can be held up to an hour while an instructor keeps editing. Examples: Page Updated 15 min, Assignment Changed 30 min, Manually Graded 60 min ([same](https://community.instructure.com/en/kb/articles/387041-canvas-notifications)).
- **Default per event** ([same](https://community.instructure.com/en/kb/articles/387041-canvas-notifications)):

  | Default | Events |
  |---|---|
  | Immediately | Announcement, Grading, Invitation, New Mention, Conversation Message, Global Announcement |
  | Daily | Discussion New Reply, Submission Comments, Late Grading, Membership Update, Administrative Notifications |
  | Weekly | Due Date, Grading Policies |
  | Off | Course Content, Files, New Topic, Announcement Created By You, All Submissions, Calendar |

- **Course Content (edits).** Covers changes to pages, assignments and quizzes. It is sent only if the editor ticks "Notify users that this content has changed". Some changes, such as a points change, send regardless ([same](https://community.instructure.com/en/kb/articles/387041-canvas-notifications)).
- **Replies.** Replying to a discussion auto-subscribes you, so later replies reach you through New Reply (default Daily). You can't subscribe to single threads ([student guide](https://community.canvaslms.com/t5/Student-Guide/How-do-I-subscribe-to-a-discussion-as-a-student/ta-p/352)).
  - Instructors are auto-subscribed to discussions they create, but not to those created by students ([instructor guide](https://community.canvaslms.com/t5/Instructor-Guide/How-do-I-subscribe-to-a-discussion-as-an-instructor/ta-p/1106)).
- **Channels.** Email (each address) plus push for a subset of categories ([Canvas Notifications](https://community.instructure.com/en/kb/articles/387041-canvas-notifications)).
  - SMS for announcements and grading ended July 31, 2021. SMS now remains only for MFA ([product blog](https://community.canvaslms.com/t5/The-Product-Blog/SMS-Notifications-for-Announcements-and-Grading-End-of-Life-July/ba-p/458971)).
- **Preferences.** Set per event × per channel. A course-level setting overrides the account setting, and each course has an "Enable Notifications" toggle ([single-course guide](https://community.instructure.com/en/kb/articles/662905-how-do-i-manage-notifications-for-a-single-course)).
- **Can't turn off.** The Course Activity Stream "cannot be disabled" ([Canvas Notifications](https://community.instructure.com/en/kb/articles/387041-canvas-notifications)).
  - Password reset: not documented.
- **Admin-configurable** ([account settings](https://community.instructure.com/en/kb/articles/661580-how-do-i-set-details-for-an-account), [sender name](https://community.canvaslms.com/t5/Admin-Guide/How-do-I-change-the-sender-name-in-account-email-notifications/ta-p/112)):
  - Root admin can "Suppress notifications from being created and sent out".
  - Root admin decides whether students may opt in to scores in email.
  - Custom sender name.
  - Admin-set per-event defaults: not documented.
- **Concluded courses.** "Users with concluded enrollments or who have restricted participation will not receive notifications" ([Canvas Notifications](https://community.instructure.com/en/kb/articles/387041-canvas-notifications)).

## Moodle

- **Events** ([Notifications](https://docs.moodle.org/503/en/Notifications)):
  - Assignment and quiz submissions (to teachers); grades and feedback (to students).
  - Due-soon (48 h / 7 days) and overdue reminders.
  - Forum posts and forum digests.
  - Enrolment expiry, sent to the user and/or the enroller.
  - System: badges, course completion, messages, new login, data privacy, admin alerts.
- **"Course content changes".** Alerts students that an activity was updated, giving the "activity title only". It fires when the editor ticks "Send content change notification" ([Notifications](https://docs.moodle.org/503/en/Notifications); tickbox described at [Content Pages](https://docs.moodle.org/503/en/Content_Pages), a plugin page; a core page for the tickbox: not documented).
- **Channels.** Web, Email, Mobile (needs the app), SMS (assignment only, needs a gateway). "By default, web and email are both enabled" ([Notifications](https://docs.moodle.org/503/en/Notifications)).
- **Preferences.** Per notification × per output ([same](https://docs.moodle.org/503/en/Notifications)).
  - Forum subscription modes are Forced / Auto / Optional / Disabled per forum ([forum capability](https://docs.moodle.org/503/en/Capabilities/mod/forum:allowforcesubscribe), [Forum settings](https://docs.moodle.org/503/en/Forum_settings)).
  - Users can subscribe to a single discussion and can choose to auto-subscribe to discussions they post in. The default for that preference: not documented ([Using Forum](https://docs.moodle.org/503/en/Using_Forum)).
- **Digest.** Per user: no digest / complete daily / subjects daily ([Add a new user](https://docs.moodle.org/503/en/Add_a_new_user)). It can be overridden per forum ([Forum FAQ](https://docs.moodle.org/503/en/Forum_FAQ)).
  - Forum mail goes out about 30 minutes after posting, which gives an edit window ([Using Forum](https://docs.moodle.org/503/en/Using_Forum)).
  - Default digest setting and send time: not documented.
- **Can't turn off** ([Notifications](https://docs.moodle.org/503/en/Notifications)):
  - Any type the admin has locked.
  - From 5.3, "New login" notifications are forced on for web, email and mobile on new installs.
  - Forced forum subscriptions can't be changed by the user.
  - Password-reset email goes to the profile address ([Add a new user](https://docs.moodle.org/503/en/Add_a_new_user)). Opt-out: not documented.
- **Admin-configurable.** Site defaults per type, plus lock and force (Site administration > Messaging > Notification settings) ([Notifications](https://docs.moodle.org/503/en/Notifications)).
- **Unenrolled users.** Developer guidance: "Only users with active enrolments should receive notifications" ([Enrolment API](https://docs.moodle.org/dev/Enrolment_API)). On re-enrolment, forum subscriptions reset to the forum default ([Unenrolment](https://docs.moodle.org/503/en/Unenrolment)).

## Blackboard Learn Ultra

- **Channels.** Activity stream, email and push (Blackboard app). SMS only for institutions that used it before Aug 2023 ([instructor notifications](https://help.anthology.com/blackboard/instructor/en/getting-started/your-account/notifications.html)).
- **Events.** The pages list these "among others" ([student notifications](https://help.anthology.com/blackboard/student/en/getting-started/your-account/notifications.html), [instructor notifications](https://help.anthology.com/blackboard/instructor/en/getting-started/your-account/notifications.html)):
  - **Students:** announcements, new content, grades and feedback, discussions, messages, due dates, new course availability.
  - **Instructors:** new content, student alerts, discussions and discussion responses, gradable items, messages.
  - Content *changes*: not documented. Only "new content" is listed.
- **Digest.** Email "right away" or one daily digest at a time the institution sets ([student page](https://help.anthology.com/blackboard/student/en/getting-started/your-account/notifications.html), [admin options](https://help.anthology.com/blackboard/administrator/en/tools-management/notifications/notification-options.html)).
- **Preferences.** Per type × per channel. The Ultra pages say settings apply to all courses; the admin docs mention per-course choice, so the sources disagree ([admin options](https://help.anthology.com/blackboard/administrator/en/tools-management/notifications/notification-options.html)).
  - Admins set the defaults ([same](https://help.anthology.com/blackboard/administrator/en/tools-management/notifications/notification-options.html)).
- **Can't turn off** ([student page](https://help.anthology.com/blackboard/student/en/getting-started/your-account/notifications.html), [activity page](https://help.anthology.com/blackboard/student/en/getting-started/activity-page.html), [announcements](https://help.anthology.com/Blackboard/Instructor/en/interact-with-students/announcements.html)):
  - Stream items for due dates and grades/feedback (students) and for items ready to grade (instructors).
  - The due-date push.
  - The system as a whole: "The notification system is always on in the Ultra experience".
  - Announcement email copies: the instructor opts in per announcement, and once sent they "are always sent and aren't controlled by your institution's global notification settings".
- **Large courses.** No notifications go to users in courses with more than 500 enrolments; this limit is hard-coded ([about notifications](https://help.anthology.com/blackboard/administrator/en/tools-management/notifications/about-the-notifications-system.html)).
- **Not documented:** per-event defaults, closed courses (beyond scheduled announcement emails not sending), billing, password reset.

## D2L Brightspace

- **Learner settings** ([personal settings](https://community.d2l.com/brightspace/kb/articles/18108-change-personal-settings-in-brightspace)):
  - Contact method.
  - Summary of Activity: Daily / Weekly / Never.
  - Instant notifications per tool × channel.
  - Grade values shown or hidden.
  - Notifications from future courses on or off.
  - "Manage my course exclusions" to mute chosen courses.
- **Announcements.** Learners opt in per course to "new announcement" and "announcement updated", per contact method ([announcements notifications](https://community.d2l.com/brightspace/kb/articles/33710-enable-notifications-in-announcements)). An edit re-notifies only if the instructor marks it "Major edit" ([Pulse notifications](https://community.d2l.com/brightspace/kb/articles/4822-notifications-in-brightspace-pulse)).
- **Content updates.** Instructor-initiated only: "Post to Course Homepage" creates an Update alert ([updated content](https://community.d2l.com/brightspace/kb/articles/3662-notify-users-about-updated-course-content)). In Classic Content, learners are notified of a change only if the instructor ticks "Notify students that the content has changed" ([Pulse notifications](https://community.d2l.com/brightspace/kb/articles/4822-notifications-in-brightspace-pulse)).
- **Push (Pulse)** ([Pulse push](https://community.d2l.com/brightspace/kb/articles/33749-view-and-configure-push-notifications-in-brightspace-pulse)):
  - Created or updated content, announcements, new or updated grades.
  - Reminders 2 days before a due date.
  - Replies to subscribed discussions and @mentions.
- **Admin-configurable** ([defaults](https://community.d2l.com/brightspace/kb/articles/4855-set-default-notification-options-for-users), [config variables](https://community.d2l.com/brightspace/kb/articles/4432-notifications-configuration-variables), [permissions](https://community.d2l.com/brightspace/kb/articles/4502-notifications-permissions)):
  - Default email state for new users (announcements, course updates, discussion tags).
  - Summary frequency, which defaults to Daily.
  - SMS defaults to off.
  - An unsubscribe link in emails, off by default.
  - Permissions for receiving instant and digest notifications.
- **Inactive courses.** Pulse "does not send alerts from courses that cannot be accessed (inactive or beyond the end date)" ([Pulse notifications](https://community.d2l.com/brightspace/kb/articles/4822-notifications-in-brightspace-pulse)).
- **Parents.** A weekly summary if the admin enables it ([parents](https://community.d2l.com/brightspace/kb/articles/4577-weekly-activity-summaries-for-parents-and-guardians)).
- **Not documented:** instructor-specific events, billing, security, and anything that can't be turned off.

## Coursera (from search excerpts)

- **Learner email categories** ([communication preferences](https://www.coursera.support/s/article/929742317-Check-and-Update-Your-Email-Communication-Preferences?language=en_US)):
  - Coursera communications.
  - Enrolled-course communication: "announcements, reminders, and discussion forum notifications".
  - Partner emails.
  - An "Opt-out of all Coursera emails" box.
- **Forums** ([forum email settings](https://www.coursera.support/s/article/208280026-Change-email-settings-for-the-forums)):
  - Learners Follow a post to get email updates.
  - Learners automatically get notifications for their own posts.
  - A per-course "Course Preferences" switch is implied, but its steps weren't in the excerpt.
- **Not documented:** instructor/partner notifications, defaults, digests, push, billing/security, behaviour after unenrolment. The partner help centre was not reachable.

## Udemy (from search excerpts)

- **Instructor email** ([instructor account section](https://support.udemy.com/hc/en-us/sections/206457427?type=instructor)):
  - Daily Q&A Digest and "New Student & Review Daily Digest".
  - Per-course "Manage Email Notifications" for Lecture Ready emails and the Q&A digest.
  - Can't turn off: "transactional emails, notifications for Q&A replies … and notifications for new direct messages".
  - Archiving a course does not unsubscribe the instructor from its emails.
- **Instructor push.** Separate toggles for DMs, Q&A and reviews, with a frequency choice; morning push at 9 AM, evening at 5 PM ([instructor mobile](https://support.udemy.com/hc/en-us/articles/360007846994-Getting-Started-With-The-Instructor-Mobile-Experience-Android)).
- **Students:**
  - Category toggles: "Updates and offerings" and "Your learning", which includes notifications from instructors ([account section](https://support.udemy.com/hc/en-us/sections/206458288-Account-and-Profile-General)).
  - Per-course "New announcements emails" toggle. Announcements cover "new lectures and other information relevant to the course" ([unsubscribe](https://support.udemy.com/hc/en-us/articles/229231147-Unsubscribe-From-Udemy-Notifications)).
  - No automatic new-lecture notice is documented. New lectures are announced manually.
- **Educational announcements.** Sent by email and posted in the course. Limited to 4 per course per month, and marketing is banned ([rules](https://support.udemy.com/hc/en-us/articles/229605828-Educational-announcements-Rules-and-guidelines)).
- **Receipts.** The course confirmation email carries the receipt ([support form](https://support.udemy.com/hc/en-us/requests/new?ticket_form_id=360002416854)).
- **Not documented:** student Q&A follow/reply notifications, account/security emails, behaviour after refund or unenrolment.

## Teachable

- **Admin alerts.** Each admin chooses their own ([Email Notifications](https://support.teachable.com/hc/en-us/articles/222884447-Email-Notifications)):
  - Enrolment: new student, paid or free enrolment.
  - Comments: requires moderation, new comment in your courses, new comment in a thread you've commented on, reply to your comment.
  - Subscriptions (owners only): failed payment, cancellation.
  - Defaults: not documented.
- **Student automated emails.** Toggled school-wide by owners ([same](https://support.teachable.com/hc/en-us/articles/222884447-Email-Notifications)):
  - Certificate of Completion.
  - Comments: a new comment in a lecture discussion the student is part of.
  - Drip Content.
  - Automatic Product Unenrollment, when access expires.
  - Free Product Receipt.
- **New lessons.** No "new lecture" or "lecture edited" email exists; drip unlock is the only content trigger ([same](https://support.teachable.com/hc/en-us/articles/222884447-Email-Notifications)).
- **Owner off-switch.** When an owner turns an automated email off, no student gets it ([opt-in/opt-out](https://support.teachable.com/en/articles/11682447-email-opt-in-opt-out)).
  - Opted-out students still get some emails "regardless of their opt-in settings"; which ones is not documented.
- **Comment opt-in.** Students set it in their profile. Owners can require moderation ([Course Comments](https://support.teachable.com/hc/en-us/articles/219824327-Course-Comments)).
- **Push.** The iOS app pushes new drip content and progress reminders ([iOS app](https://support.teachable.com/en/articles/11682426-use-the-ios-app-as-a-student)).
- **Not documented:** in-app bell, digests, SMS, password-reset policy.

## Thinkific (from search excerpts)

- **Owner controls.** Owners and Site Admins toggle each email on Admin and Student tabs ([Automated Email Notifications](https://support.thinkific.com/hc/en-us/articles/360039095614-Automated-Email-Notifications)).
  - Owners can't turn off: digital download, webinar, failed payment and trial-end emails.
  - The purchase receipt *can* be turned off ([receipts](https://support.thinkific.com/hc/en-us/articles/360035210354-Student-Order-Receipts-and-Payment-Notifications)).
- **New content.** No email when drip content unlocks; students see in-lesson prompts and app push ([drip](https://support.thinkific.com/hc/en-us/articles/360030737153-How-are-students-notified-when-new-Drip-Content-is-released)).
  - The nearest substitute is a Sunday Weekly Reminder listing incomplete courses ([weekly reminder](https://support.thinkific.com/hc/en-us/articles/360030717833-Weekly-Reminder-Emails)).
- **Discussions.**
  - Students get an email when someone replies to a post they created; the owner enables it and the student can opt out.
  - Course Admins (instructors) get discussion emails only for courses assigned to them, only if a Site Admin enabled it ([Course Admins](https://support.thinkific.com/hc/en-us/articles/360030735613-Course-Admins)).
- **Student opt-out.** Students can opt out of weekly reminders, discussion replies and community email ([unsubscribe](https://support.thinkific.com/hc/en-us/articles/360039099054-How-can-students-turn-off-or-unsubscribe-from-email-notifications)).
- **Community** ([community notifications](https://support.thinkific.com/hc/en-us/articles/7300696848407-How-Do-Community-Notifications-Work), [weekly digest](https://support.thinkific.com/hc/en-us/articles/30998329390615-Communities-Weekly-Digest), [DMs](https://support.thinkific.com/hc/en-us/articles/32401372005783-Communities-Direct-Messaging)):
  - In-app and push notifications can't be turned off by anyone.
  - Weekly digest on Tuesdays, off by default.
  - DMs: in-app every 5 minutes, email every 6 hours.
- **Enrolment and payments.**
  - Bulk unenrolment sends no notification ([bulk enrol](https://support.thinkific.com/hc/en-us/articles/360030351374-Bulk-Enroll-and-Unenroll-Students)).
  - Failed payments send a first email, then a lost-access email once retries run out ([failed payments](https://support.thinkific.com/hc/en-us/articles/5964503973271-Thinkific-Payments-Failed-Student-Payments)).

## Kajabi

- **Admin alerts** ([email notifications](https://help.kajabi.com/hc/en-us/articles/360036864314-How-to-Update-Your-Email-Notifications)):
  - Comments and replies on lessons and posts.
  - New community posts.
  - Subscription and payment events.
  - Account & security emails "can't be disabled".
- **Customer automated emails** ([automated emails](https://help.kajabi.com/en/articles/17174367-edit-automated-email-notifications)):
  - Member Drip Notification.
  - Announcement.
  - Reply Comment: goes *only to the author of the parent comment*.
  - Mention.
  - New Community Admin Post.
  - Offer Purchase Confirmation: the only one documented as possible to turn off, per Offer.
- **Customer opt-outs.** Products and promotions, product updates, replies to posts and comments, community posts, offers granted ([customer preferences](https://help.kajabi.com/en/articles/12695417-how-your-customers-can-update-their-email-preferences)).
- **Marketing vs transactional.** Purchase confirmations and access notices are sent "regardless" of unsubscribe; announcements count as marketing ([marketing vs transactional](https://help.kajabi.com/en/articles/17175182-marketing-and-transactional-emails)).
- **Announcements.** Email is optional per announcement and sends immediately. They also appear in the Library, and app users get a push ([announcements](https://help.kajabi.com/hc/en-us/articles/360037253053-How-to-Send-a-Product-Announcement)).
- **Community** ([community notifications](https://help.kajabi.com/articles/products/community/community-settings-notifications), [weekly digest](https://help.kajabi.com/en/articles/17174415-communities-weekly-digest)):
  - Email, in-app and push, all on by default.
  - Members set per feature × channel, choosing All / Mentions / Muted.
  - Admin-disabled features can't be re-enabled by members.
  - Email goes out for replies to the member's message, mentions and DMs. It doesn't go out for others' top-level posts unless the member follows them.
  - Weekly digest on Thursdays.
- **Not documented:** behaviour on access expiry.

## Synthesis for Cadence

**Role mapping.**
- Student = learner (Canvas student, Moodle student, Kajabi customer/member).
- Instructor = course owner (Canvas/Moodle teacher, Udemy instructor, Teachable author, Thinkific Course Admin).
- Platform Admin = Cadence staff (LMS site/root admin; Teachable/Thinkific/Kajabi owner when acting platform-wide).
- Team Admin: no platform here documents an equivalent recipient for seat-holder activity.

**Common patterns**

1. **Content edits are opt-in or off by default.** Canvas Course Content defaults to Off and needs the editor's "notify" tick. Moodle and Brightspace Classic use the same tickbox. Brightspace announcements re-notify only on a "Major edit". Creator platforms have no edit notification at all.
2. **Built-in delays protect against bursts of edits.** Canvas holds Page Updated for 15 min and Assignment Changed for 30 min. Moodle delays forum mail by 30 min.
3. **Replies notify the parent author.** Kajabi sends only to the parent author. Canvas and Moodle subscribe the poster automatically. Thinkific and Teachable notify the post creator, or anyone in the thread.
4. **Instructors are notified of comments in their own courses.** Teachable, Kajabi and Udemy Q&A all do this. Udemy makes Q&A reply notifications non-optional.
5. **Discussion email defaults to a digest or a delay, not instant.** Canvas New Reply defaults to Daily. Mentions and announcements go out immediately.
6. **Granularity is per event × per channel, plus a per-course mute.** Canvas, Brightspace, Udemy and Coursera offer the per-course control.
7. **Can't turn off:** transactional, security and receipt email (Kajabi, Udemy, Moodle new-login); the in-app feed (Canvas, Blackboard); and admin-locked types.
8. **Lost access means no notifications.** Canvas: concluded enrolments get none. Moodle: only active enrolments. Brightspace Pulse: no alerts from inactive courses.

**Outliers.**
- Thinkific lets owners turn off receipts.
- Blackboard announcement email ignores user and global preferences.
- Blackboard sends nothing to users with more than 500 enrolments in a course.

**Recommendations for v1**

| Event | Recipient | In-app | Email | Optional? |
|---|---|---|---|---|
| (a) Lesson changed on an enrolled course | Student with active Enrollment | On | Daily digest (default) | Yes, per channel and per course |
| (b) Student comment on a lesson | The course's Instructor | On | Immediate | Yes |
| Reply to my comment | Parent commenter (Student or Instructor) | On | Immediate | Yes |
| Instructor reply in a thread | Parent commenter only (no thread fan-out) | On (could be badged "Instructor") | Immediate | Yes |
| Receipts, password reset, email verification, seat invitation | Purchaser / account holder / invited Student | — | Always | **No** |

- **Lesson changes need a notify gate.** Don't fire one notification per save. Do two things:
  - Add an Instructor-side "notify Students of this change" tick, defaulting off for minor edits, as Canvas, Moodle and Brightspace do. Alternatively, debounce: collapse edits within about 15–30 minutes into one event, like Canvas's hold.
  - Batch email into a daily digest, as Canvas, Moodle and Brightspace do.

  In-app can show the change immediately, deduplicated per lesson.
- **Replies notify the parent commenter, Instructor replies included.** Every platform documenting replies does this. With one level of replies, "parent commenter" is unambiguous. Don't notify other repliers in the thread for v1; Kajabi's parent-only rule keeps volume low. Don't notify the Instructor about their own comments or replies (Canvas "Created By You" defaults Off).
- **Defaults.** In-app on for everything. Email on for (b) and replies (low volume, actionable). Email for (a) defaults to a daily digest.
- **Per-course muting.** Ship it for Students; Canvas, Brightspace and Udemy all have it. Instructors may want it too, but with one Instructor per course, muting (b) means nobody hears about comments. Allow it only for email, and keep in-app on.
- **Non-optional.** Account/security and transactional email: receipts, password reset, Team Admin seat purchase and invitation. Keep the in-app feed as the always-on record, as Canvas and Blackboard do; only push/email are toggled.
- **Lapsed Students.** Stop lesson-change notifications when Enrollment is lost, matching Canvas, Moodle and Brightspace. Keep delivering replies to their *existing* comments? Not documented anywhere. Recommend in-app only, or nothing. A re-enrolled Student should get default preferences back (Moodle resets forum subscriptions on re-enrolment).
- **Team Admins.** Out of scope for v1. No platform here documents a notification for the person buying seats. Seat purchase and invite email are transactional.

## Sources

- Canvas:
  - https://community.instructure.com/en/kb/articles/387041-canvas-notifications
  - https://community.instructure.com/en/kb/articles/662905-how-do-i-manage-notifications-for-a-single-course
  - https://community.instructure.com/en/kb/articles/661580-how-do-i-set-details-for-an-account
  - https://community.canvaslms.com/t5/Student-Guide/How-do-I-subscribe-to-a-discussion-as-a-student/ta-p/352
  - https://community.canvaslms.com/t5/Instructor-Guide/How-do-I-subscribe-to-a-discussion-as-an-instructor/ta-p/1106
  - https://community.canvaslms.com/t5/Admin-Guide/How-do-I-change-the-sender-name-in-account-email-notifications/ta-p/112
  - https://community.canvaslms.com/t5/The-Product-Blog/SMS-Notifications-for-Announcements-and-Grading-End-of-Life-July/ba-p/458971
- Moodle:
  - https://docs.moodle.org/503/en/Notifications
  - https://docs.moodle.org/503/en/Content_Pages
  - https://docs.moodle.org/503/en/Capabilities/mod/forum:allowforcesubscribe
  - https://docs.moodle.org/503/en/Forum_settings
  - https://docs.moodle.org/503/en/Using_Forum
  - https://docs.moodle.org/503/en/Forum_FAQ
  - https://docs.moodle.org/503/en/Add_a_new_user
  - https://docs.moodle.org/503/en/Unenrolment
  - https://docs.moodle.org/dev/Enrolment_API
- Blackboard:
  - https://help.anthology.com/blackboard/student/en/getting-started/your-account/notifications.html
  - https://help.anthology.com/blackboard/instructor/en/getting-started/your-account/notifications.html
  - https://help.anthology.com/blackboard/student/en/getting-started/activity-page.html
  - https://help.anthology.com/Blackboard/Instructor/en/interact-with-students/announcements.html
  - https://help.anthology.com/blackboard/administrator/en/tools-management/notifications/notification-options.html
  - https://help.anthology.com/blackboard/administrator/en/tools-management/notifications/notification-types.html
  - https://help.anthology.com/blackboard/administrator/en/tools-management/notifications/about-the-notifications-system.html
- D2L Brightspace:
  - https://community.d2l.com/brightspace/kb/articles/18108-change-personal-settings-in-brightspace
  - https://community.d2l.com/brightspace/kb/articles/33710-enable-notifications-in-announcements
  - https://community.d2l.com/brightspace/kb/articles/4855-set-default-notification-options-for-users
  - https://community.d2l.com/brightspace/kb/articles/4432-notifications-configuration-variables
  - https://community.d2l.com/brightspace/kb/articles/4502-notifications-permissions
  - https://community.d2l.com/brightspace/kb/articles/3662-notify-users-about-updated-course-content
  - https://community.d2l.com/brightspace/kb/articles/33749-view-and-configure-push-notifications-in-brightspace-pulse
  - https://community.d2l.com/brightspace/kb/articles/4822-notifications-in-brightspace-pulse
  - https://community.d2l.com/brightspace/kb/articles/4577-weekly-activity-summaries-for-parents-and-guardians
- Coursera:
  - https://www.coursera.support/s/article/929742317-Check-and-Update-Your-Email-Communication-Preferences?language=en_US
  - https://www.coursera.support/s/article/208280026-Change-email-settings-for-the-forums
- Udemy:
  - https://support.udemy.com/hc/en-us/sections/206457427?type=instructor
  - https://support.udemy.com/hc/en-us/articles/360007846994-Getting-Started-With-The-Instructor-Mobile-Experience-Android
  - https://support.udemy.com/hc/en-us/sections/206458288-Account-and-Profile-General
  - https://support.udemy.com/hc/en-us/articles/229231147-Unsubscribe-From-Udemy-Notifications
  - https://support.udemy.com/hc/en-us/articles/229605828-Educational-announcements-Rules-and-guidelines
  - https://support.udemy.com/hc/en-us/requests/new?ticket_form_id=360002416854
- Teachable:
  - https://support.teachable.com/hc/en-us/articles/222884447-Email-Notifications
  - https://support.teachable.com/en/articles/11682447-email-opt-in-opt-out
  - https://support.teachable.com/hc/en-us/articles/219824327-Course-Comments
  - https://support.teachable.com/en/articles/11682426-use-the-ios-app-as-a-student
- Thinkific:
  - https://support.thinkific.com/hc/en-us/articles/360039095614-Automated-Email-Notifications
  - https://support.thinkific.com/hc/en-us/articles/360035210354-Student-Order-Receipts-and-Payment-Notifications
  - https://support.thinkific.com/hc/en-us/articles/360030737153-How-are-students-notified-when-new-Drip-Content-is-released
  - https://support.thinkific.com/hc/en-us/articles/360030717833-Weekly-Reminder-Emails
  - https://support.thinkific.com/hc/en-us/articles/360030735613-Course-Admins
  - https://support.thinkific.com/hc/en-us/articles/360039099054-How-can-students-turn-off-or-unsubscribe-from-email-notifications
  - https://support.thinkific.com/hc/en-us/articles/7300696848407-How-Do-Community-Notifications-Work
  - https://support.thinkific.com/hc/en-us/articles/30998329390615-Communities-Weekly-Digest
  - https://support.thinkific.com/hc/en-us/articles/32401372005783-Communities-Direct-Messaging
  - https://support.thinkific.com/hc/en-us/articles/360030351374-Bulk-Enroll-and-Unenroll-Students
  - https://support.thinkific.com/hc/en-us/articles/5964503973271-Thinkific-Payments-Failed-Student-Payments
- Kajabi:
  - https://help.kajabi.com/hc/en-us/articles/360036864314-How-to-Update-Your-Email-Notifications
  - https://help.kajabi.com/en/articles/17174367-edit-automated-email-notifications
  - https://help.kajabi.com/en/articles/12695417-how-your-customers-can-update-their-email-preferences
  - https://help.kajabi.com/en/articles/17175182-marketing-and-transactional-emails
  - https://help.kajabi.com/hc/en-us/articles/360037253053-How-to-Send-a-Product-Announcement
  - https://help.kajabi.com/articles/products/community/community-settings-notifications
  - https://help.kajabi.com/en/articles/17174415-communities-weekly-digest
