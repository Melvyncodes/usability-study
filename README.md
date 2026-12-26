# Field Record

Field Record is a runnable moderator worksheet and three-task usability study protocol for [Mend Ticket](https://melvyncodes.github.io/product-concept-research/), a repair café visit planner. The study asks whether someone can produce a relevant preparation ticket, interpret it and revise it when circumstances change. The worksheet and facilitator rehearsal are finished. Participant sessions and findings are pending.

## Run the worksheet

Use Python 3 to run `python -m http.server 8000 --bind 127.0.0.1` from this folder and open http://127.0.0.1:8000/. With Node 22 or newer run `node --test`. No packages, account or backend are required. Read [the task rules](./protocol.mjs), [the worksheet](./index.html) and [the browser controller](./app.mjs).

## Facilitate one session

1. Open the worksheet and the linked planner in separate tabs. Start in Rehearsal to try the instrument yourself. For a real session, use a fresh worksheet and choose Observed session before entering data. Invite people who might take an item to a repair café. Explain the purpose, agree how anonymous observations may be used and confirm they can stop at any time.
2. Read the jacket, washer and change-of-plan prompts in order. The last prompt depends on the previous answer. Ask “What would you do next?” and let the participant drive. Keep the folded success criterion on the moderator's screen. Record an observable action or short anonymous paraphrase. Someone completing the criterion without a hint earns Independent. Use With help for completion after a hint, or Stopped when the task ends without completion. Leave unattempted tasks blank.
3. Save each task. Moving around keeps drafts in the tab. Editing a saved task returns it to draft until saved again. The first edit locks the session type to protect the distinction between practice and observation. Download before closing or refreshing. Reports show task counts for one session and mark missing tasks Unrecorded.
4. Debrief with “What advice would you act on?” and “What was unclear?” Keep only consented, anonymous reports. When reviewing multiple real sessions, group repeated obstacles by task, check them against the recorded actions and list unanswered questions. Keep rehearsal files out of the participant set.

## December 26 rehearsal

The facilitator ran the following checks in Chrome against the local Mend Ticket implementation, at 360 and 1100 pixels. These are interface observations from scripted actions. No participants took part.

| Task | Action and observed evidence |
| --- | --- |
| Torn jacket | Accepted Clothing, chose Yes and generated a ticket. Focus moved to the result, which asked about clothing repair availability. |
| Heavy washer | Selected Appliance and No or unsure. The ticket said to contact the organiser first and describe the item's size. |
| Change of plan | Switched the carry answer to Yes. The existing ticket disappeared. Submitting again produced Prepare your visit and a prompt to describe what stopped working. |

The jacket route starts with Clothing preselected. A correct jacket ticket alone cannot show that someone noticed the item selector. Use the washer task to observe selection. The change-of-plan task also gives the moderator a concrete question for a live session: does the person discover that they need to generate a fresh ticket? Participant success rates, timings and preferences remain unknown.

## Implementation and checks

HTML supplies labelled controls, CSS lays out the moderator rail and task sheet, and JavaScript holds separate draft and saved records in tab memory. Each task ID can have one saved record. Text export orders records by the protocol. The static entry works under a repository subpath. Only the optional planner link opens an external site. No observation is uploaded or retained on refresh. Five unit tests cover the protocol, input rules, empty tasks, evidence labels and report order. Chrome checks covered switching drafts, saving, invalidating an edited result, report download and horizontal fit at both widths.

## Visual and research references

IBM Carbon uses distinct neutral surfaces, action blue and IBM Plex typography. This worksheet uses IBM's published cool gray 10 (#f2f4f8) canvas, white paper, gray 100 (#161616) text, blue 100 (#001141) masthead, blue 10 (#edf5ff) task rail and blue 70 (#0043ce) action. The selected task has a blue edge. Saved and Draft use words. IBM Plex Sans is used when installed, with Segoe UI and Arial as local alternatives. Body text on white has 18.10:1 contrast, and white action text on blue has 7.79:1. [Carbon color](https://carbondesignsystem.com/elements/color/overview/) · [IBM palette](https://www.ibm.com/design/language/color/) · [Carbon type](https://carbondesignsystem.com/elements/typography/overview/)

The GOV.UK Design System groups a single-choice question under a shared legend. Its service typeface is GDS Transport. We carried the labelled radio group into the worksheet and used our local type stack. The Service Manual informed the use of task prompts, observation and neutral follow-ups. [Radios](https://design-system.service.gov.uk/components/radios/) · [Typeface](https://design-system.service.gov.uk/styles/typeface/) · [Moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing)
