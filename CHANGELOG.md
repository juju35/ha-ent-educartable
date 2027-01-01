# Changelog

## 1.13.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

## 1.12.3 - 2026-12-30

### Fixes
- **Panel**: opened before any dashboard, on a page that has already loaded more than 250 files, the texts it shares with the card are shown in your language instead of staying in English

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster.

## 1.12.2 - 2026-12-30

### Fixes
- **Panel**: when new data comes in, only what changed is drawn again: a button keeps its focus, and the settings being edited are left alone

### Performance
- The panel opens faster the first time after an update, away from home above all: Home Assistant now sends the files of the integration compressed, 90 KB instead of 320 KB

## 1.12.1 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.

## 1.12.0 - 2026-12-25

### Features
- **Cards**: a round button at the top right of the header opens the panel, on the card's account. The button to the Educartable website now has a globe icon.

### Fixes
- **Card and panel**: the pictures of the messages opened no longer pile up in the browser's memory until the page is reloaded: the last 20 are kept, the older ones are freed and fetched again when shown.

## 1.11.2 - 2026-12-24

### Fixes
- **Card and panel**: the illustrated header follows a switch between the light and dark modes at once, without reloading the page.

## 1.11.1 - 2026-12-24

### Fixes
- A file over 40 MB sent from the panel is refused as soon as the limit is passed, not once received.

## 1.11.0 - 2026-12-22

### Features
- Each tab of the panel has its own illustrated header, drawn from your data by day and by night: the playground, the play mat and its puzzle, a piece missing for each homework left, the children's lockers and the liaison book to sign, the puppet theatre announcing the news, the painting corner, the giraffe and the school reports, and the busy board of the settings.
- The title of every tab but Home is the tab's name, with its own result beside it and its latest item under it; Home keeps Educartable, the children and the last update.
- On a phone, the most telling part of the picture stays beside the text, and the tall header shows all of it.
- During the school holidays, the suitcase and the picture of the season stay on Home; when the portal cannot be reached, the picture turns grey on every tab.

## 1.10.0 - 2026-12-22

### Features
- The illustrated header is redrawn as a nursery school playground: the coloured school, the slide, a tree and a ball, day and night.
- What is waiting is larger: the envelope with the number of messages to sign, the sheet and its pen, now with the number of homework, or the ticked sheet. When the portal cannot be reached, the picture turns grey under a crossed out cloud.
- During the school holidays a suitcase waits with a decorated fir tree, a snowman, tulips, a parasol, a pumpkin, or bunting and balloons on a public holiday; what is waiting stays shown over it.
- The picture fades in right of the text, whatever the length of the title and the width of the card; the panel shows it too, on the tall phone header as well.

## 1.9.0 - 2026-12-22

### Features
- Add **Header on phones** to Settings: Tall gives phones a 118 px header, with the scene under the title and the buttons.
- Draw the header, the tabs and the folded bar up to the edges of the screen on phones with a status bar, a camera or a status capsule, their content staying clear of it.

## 1.8.0 - 2026-12-22

### Features
- Add detail to the schoolbag and books in the illustrated header.

## 1.7.0 - 2026-12-22

### Features
- School closures are drawn in the illustrated header instead of a plain bar above it, on the cards and the panel: the schoolbag becomes a suitcase with a picture of the season (fir tree, snowman, blossom, parasol, autumn leaves, bunting for public holidays and bridge days), and the closure's name joins the subtitle. The status pill stays, and whatever is waiting (messages to sign, homework) stays in the picture.

### Fixes
- The closure no longer disappears while the open data is read again, nor when it cannot be reached.

## 1.6.0 - 2026-12-21

### Features
- Show active school breaks, French public holidays and school bridge days in a status banner.

## 1.5.0 - 2026-12-15

### Features
- Card: new `show_read_words` option (off by default, also in the visual editor) to list the liaison book messages already read, signed or sent by the family after the ones still to deal with, up to `max_items`, as the panel's Liaison book tab does. The section no longer disappears once everything is signed; each row unfolds to its text and attachments like the other sections (#35).

## 1.4.1 - 2026-12-13

### Fixes
- The card takes the colour of the new integration icon's family (`#47bc75`, was `#f28c1e`): its header pastille and accent match the icon and the project's tile on the showcase site.

## 1.4.0 - 2026-12-13

### Features
- The card header icon is now the school bag (`mdi:bag-personal`) of the new integration icon and sidebar entry (was an open book).

## 1.3.0 - 2026-12-13

### Features
- New icon, in the shared style of the ha-* integrations: a rounded tile in the colour of its family, a white pictogram that says what it does and a round badge for the detail (mdi:bag-personal + mdi:pencil). The sidebar entry now shows `mdi:bag-personal` (was `mdi:book-open-variant`), the same pictogram as the icon.

## 1.2.8 - 2026-12-12

### Fixes
- **The cards no longer stay in English on the first opening of the app**: only English ships in the bundle, every other language is fetched when a card first needs it, and the cards are redrawn once it is in. That redraw only reached the cards attached to the page, while Home Assistant builds a view's cards and gives them their state before attaching them (one by one in the masonry view, and a cached view keeps them detached): a card drawn in English meanwhile kept English until the page was reloaded. Every card and visual editor configured so far is now redrawn, attached or not; the visual editor sets its labels and lists again once the translations are in; the language picked in Home Assistant's profile is fetched at start-up even when the page does not show it yet; and a language file that fails to load (a cold start, a network hiccup) is fetched again a few times, with a growing delay.
- **Buttons follow the ha-* charter**, in the card and the panel: no filled face any more — an outline on a see-through face, 18 px round; the action of a block (Sign, Mark as read, Send…) outlined in the accent with accent-tinted text, the other ones (Cancel…) neutral; the selected filter, survey answer and child are outlined in the accent without a fill, like the selected pill and the active button of the folded top bar; the hover is tinted. Tiles have the 10 px radius of the other ha-* cards.
- Folded top bar: the tab pills and the round buttons look as in the other ha-* panels — a thin grey outline at rest, the selected tab and the active button outlined in the accent (1.5 px) with the icon in the accent, without a tinted fill.

## 1.2.7 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.

## 1.2.6 - 2026-12-09

### Fixes
- The page background a theme sets behind every page (`ha-panel-background`, e.g. the ha-christmas scenery) now really shows behind the panel: Home Assistant paints the custom panel's wrapper with the page color, which hid it; the panel makes that wrapper transparent.

## 1.2.5 - 2026-12-09

### Fixes
- The panel page is transparent, so the background a theme sets behind every page (`ha-panel-background`, Home Assistant 2026.12+, e.g. the ha-christmas scenery) shows behind the panel instead of being hidden by a flat color. Unchanged with themes that set no such background.

## 1.2.4 - 2026-11-29

### Fixes
- Contrast: the panel's cards stand out from the page with a deeper soft shadow (raised cards with a thin edge in a dark theme) and their rows from the cards, as in the other ha-* panels.

## 1.2.3 - 2026-11-29

### Fixes
- Notifications: the notify actions offered in the options (and in the panel's Settings tab) now include the notify entities that newer platforms create (the Telegram bot, the companion apps), not only the `notify.<name>` services, and they are sent with `notify.send_message`. A Telegram bot could not be picked at all before: it registers an entity, not a service.

## 1.2.2 - 2026-11-29

### Fixes
- Homework that asks to be checked: ticking its last box now also records the message itself, as the portal's own card does (the integration only ticked the pupil's box, so the message stayed undone on the portal's side).
- Homework: the done box is now read from the pupil's recipient entry, as the portal's own task list and card do. Ticking a homework in Home Assistant used to come back unticked at the next update, because the message's achievement was read instead: the box looked set until Home Assistant restarted, then the homework showed as to do again. A homework read but never ticked now counts as to do, as on the portal.

## 1.2.1 - 2026-11-27

### Fixes
- Opening a document: the new tab no longer keeps a link back to the Home Assistant page (`opener` cut).

## 1.2.0 - 2026-11-26

### Features
- Homework shows its online exercises (named from the portal's catalogue) and its revisions (dictation words, tables, a lesson, a poem to learn), with a link to do them on Educartable.
- *Follow a child* in the panel's Settings tab, with the tracking code the school gives (sent straight to the integration, never through an action), and `educartable.unfollow_child` to stop following one.
- A child no longer followed (here or on the portal) loses its device and its entities; a child's device left behind can be deleted from its page.
- `educartable.delete_message`: delete a message you wrote to the teacher (*Delete the message* in the panel, with a confirmation).
- `educartable.delete_notification`: delete a notification of the portal (bin next to it on the panel's home page).
- Archived messages are hidden when *hide the archives* is set in the portal's family app.
- *Translate* is offered only as the portal's app does: not when the author did not allow it, nor on a message already in your language.

## 1.1.1 - 2026-11-26

### Fixes
- Homework updates again: the portal now answers HTTP 500 when its messages are filtered by pupil, so the homework is read once for the family, as the portal's app does, and shared out by child the same way: its pupil recipients, else the pupils of its classroom (#14).
- A part of the portal that could not be read (homework, liaison book, news…) is now written in the log: a warning when it starts, then debug while it lasts.

## 1.1.0 - 2026-11-24

### Features
- Attach files to a reply or a new message: the paperclip in the panel (up to 10 files of 40 MB: pictures, PDF, office documents, audio, video), or `attachments` in `educartable.reply` and `educartable.write_message` with paths Home Assistant may read (a camera snapshot…). A reply can be made of files only; a new message's files go in its first comment, as the portal does.
- *Translate* under a message in the panel, by the portal's own translation, when Home Assistant is not in French; *Show the original* goes back.

## 1.0.0 - 2026-11-24

First stable version: every part of the portal's family app is covered, and the work-in-progress banner is gone.

### Features
- The class life (cahier de vie): a **Class life** sensor and panel tab with the class's posts, their photos and links, a heart to like them and their conversation with the teacher. `educartable.like_activity` action and `educartable_new_activity` event (also notified).
- **Next appointment** sensor with every appointment booked ahead, and a *Next appointments* box on the panel's home page.
- **School events** calendar: the events of the news on their own day and the appointments booked for the children.
- **Unread notifications** sensor with the portal's notifications (a cancelled appointment told with its author and time), shown on the panel's home page and marked as read one by one or all together. `educartable.mark_notifications_read` action.
- Links attached to messages and homework (videos, sites) open from their row.
- Parent meetings say when the child is expected too; archived messages are read only.
- Delete one of your own comments in a conversation. `educartable.delete_comment` action.

### Fixes
- Class-life posts are no longer counted as homework to do.
- An event is dated on its own day, not on the day it was published.

## 0.4.0 - 2026-11-24

### Features
- Reply to the teacher: each message's private conversation opens under it in the panel, with a reply box; a reply the message asks for is recorded as given. `educartable.reply` action.
- Write a new message to the teacher from the Liaison book (*New message*: children, subject, text; one message per classroom, children whose teacher paused messages left out). `educartable.write_message` action.
- Answer surveys: the questions and options under the message, sent for the children concerned and changed until the deadline. `educartable.answer_survey` action.
- Book parent meetings: the slot booked for each child and the free ones, day by day, with a confirmation and the child to book for; cancel a booking. `educartable.book_appointment` and `educartable.cancel_appointment` actions.
- The livret: a **School reports to sign** sensor, a **School reports** tab in the panel (school reports and attestations of each child, their PDF) and *Sign* as consulted with the signer's name. `educartable.sign_document` action and `educartable_new_document` event (also notified).
- The sidebar badge and the panel's home page count the school reports to sign.
- Accounts that chose their panel tabs before get the new School reports tab.

## 0.3.0 - 2026-11-24

### Features
- Sign a liaison-book message from the card or the panel (a confirmation at the top with the signer's name, prefilled), or mark it as read; `educartable.sign` and `educartable.mark_read` actions. Administrators only.
- Tick a homework that asks to be done, child by child, from the card, the panel or the new to-do lists.
- Rows unfold to the message's or homework's text, its author and its attachments: images shown, PDFs and other files opened through Home Assistant (signed link, administrators only).
- A **Homework** calendar (every child's homework on its due date) and one **Homework** to-do list per child.
- `educartable_new_homework`, `educartable_new_message` and `educartable_new_news` events, and optional notifications to the notify actions of your choice (options and panel Settings).
- **Reconfigure**: change the credentials, or switch each one between a stored value and a `secrets.yaml` entry.

### Fixes
- A liaison-book message is to sign when it asks for a signature that nobody gave yet, as the portal's own app decides it (it was read from its recipients' boxes).
- Diagnostics no longer contain any title, name or class: only counts.

## 0.2.0 - 2026-11-24

### Features
- `custom:educartable-card`, shipped with the integration and added to the dashboard resources: the illustrated school-corner header (the envelope of the liaison book to sign, the pen of the homework left), counts of homework, messages to sign and news, then the liaison book to sign, the homework of every child and the news (events and parent meetings told apart).
- `custom:educartable-mini-card`: the counts, with a button to open the full card in place.
- Educartable sidebar panel: Home (child filter, school week, tiles, To do and news), Homework (one box per due day with its progress), Liaison book, News and Settings tabs; the top bar folds on scroll.
- A badge on the panel's sidebar entry: messages to sign and homework to do, summed over every account.
- New options, also set from the panel: show the panel, the tabs it shows and who its top bar is hidden for.
- A **Last update** sensor carrying the children and the panel options; each homework sensor now says whose homework it is.
- The integration is translated into the 22 languages of the other ha-* projects (only English and French before).

## 0.1.0 - 2026-11-23

### Features
- First read-only release. Signs in to the Educartable family portal (OpenID Connect, with optional two-factor code; credentials can live in `secrets.yaml`) and exposes, for every account:
  - one device per child with a **Homework to do** sensor (count + the homework in its attributes),
  - a **Liaison book to sign** sensor (count of messages still to sign, across all children),
  - a **News** sensor (recent news, events and parent meetings).
- A `educartable.refresh` action to fetch the latest data on demand.
