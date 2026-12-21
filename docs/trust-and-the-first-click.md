# Trust and the first click

What we learned on Dec 21, 2026 from three products that get anxious people
to start a hard, unfamiliar process, and what it means for slingshotiep.com.
Reference this before changing the home page, a landing page or the first
screens of the family app.

The hardest part of Slingshot is the first click. We ask a parent, often
worried and often already let down by institutions, to hand over their
child's records and learn a process full of terms. Every page has to answer
three questions before it asks for anything: who is behind this, what will
it ask of me, and what happens if it cannot help.

## What the three products do

### Upsolve (free bankruptcy filing, a nonprofit)

- **The outcome and the cost, in the headline.** "Erase your debt with
  bankruptcy. Our nonprofit prepares your forms for $0."
- **The whole path, with time per step.** Screener: 2 minutes. Questionnaire:
  a few hours. Review: 1 to 2 weeks. Court: 1 afternoon. Discharge: 2 to 3
  months. Fear of the unknown is the barrier; a timeline removes it.
- **"Why trust" as three plain promises:** you are in control of your
  information; it leaves our servers only when you print your forms; it is
  free because we are a nonprofit.
- **Limits before the first question.** "We will never ask you for a payment
  or credit card." "Only a good fit for simple cases." "Upsolve is not your
  lawyer." And what happens if you do not qualify.
- **An easy first question** (zip code), one per screen, with a progress bar.
- **No dead ends.** "Upsolve doesn't serve Maryland, but we can recommend an
  affordable attorney." The honest gap comes with a next step.
- **Proof in numbers:** families helped, debt relieved, star ratings from
  named reviewers, press.

### Propel (EBT and benefits app)

- **One number people came for**, shown in the hero: a balance, "Welcome
  back, Marie".
- **"Try it out first"** next to "Download".
- **Photos of the moment of use** (in the grocery aisle), real settings.
- **The reviews shown answer the fear** people have (security).

### Hello Divorce

- **Name the feeling, then the part we take on.** "Divorce is hard. The legal
  part doesn't have to be."
- **Name the specific fear, then the person.** "Scared of filing the paperwork
  wrong? A real person does it with you." A named role (Forms Specialist).
- **The product preview is a path:** estimated timeline, "On track", later
  steps locked until earlier ones are done.
- **Intake asks where you are, before what you need:** researching, ready,
  filed, my spouse filed, done. Then state. Then "Do any of these apply?"
  with Skip.
- **A free call is always one click away.**

## Principles for Slingshot

1. **A person first.** Lead with who is behind this: a credentialed advocate
   who is also a parent. For a family a firm invited, lead with their
   advocate's name and face.
2. **Show the whole path, with time per step, before asking for anything.**
3. **Plain promises and honest limits before the first question:** free for
   families, no card; only people you allow see your child's records and you
   can take that back; Slingshot is not a lawyer; you can stop and come back.
4. **Meet them at their stage.** Something seems off; waiting on an
   evaluation; have an IFSP or IEP; a meeting is coming up; I disagree with
   the school. Then one free-text question: what is hardest right now?
5. **Let them see it before they upload.** A demo case (Jordan) to click
   through, before we ask for a document.
6. **A human is always one click away.** Text or call, on every screen.
7. **Honest gaps with a next step.** "We could not find a services section.
   Is there one?" and who will help.
8. **Proof we can stand behind.** Credentials, the Weinfeld Education Group
   partnership (with WEG's permission), and real counts when we have them.
   Never a counter or a review we cannot show is real.
9. **Photos of the moment of use:** a kitchen table with school papers, a
   parking lot before a meeting. Spanish visible from the first screen.
10. **Our writing rules are a trust feature.** Copy that reads as generated
    (em dashes, "X, not Y", warm filler) is now the signature of the many
    quickly built tools in this space. Plain, specific sentences in a
    parent's own words are what set us apart.

## The home page today, against these principles

Reviewed Dec 21, 2026 from screenshots of www.slingshotiep.com.

**Working**

- The hero speaks to the feeling: "No parent should walk into an IEP meeting
  alone."
- Two paths in, one human ("Get a free IEP review") and one self-serve
  ("Or start free on your own"). This is the Hello Divorce pattern.
- The "Built by" card puts faces and credentials beside the hero.
- The privacy line sits under the buttons.
- Product screenshots show real screens, including page citations.

**Broken**

- **The brand font does not load; the whole site renders in Times.** The live
  HTML asks for the class `__variable_64a611`, while the stylesheet defines
  `__variable_a11773`, so `--font-jakarta` is empty and the font stack falls
  back to the browser default. The page and its stylesheet come from different
  builds. Redeploy with a clean build cache, and give the font stack a fallback
  that survives an empty variable.

**To change**

- **Copy that breaks our own rules:**
  - "The IEP is written for the district, not for you." (X, not Y)
  - "Walk into the meeting with a record instead of a worry." (contrast)
  - "So you don't just show up with feelings. You show up with a record."
  - "Not just the school's version."
  - "Adjustments that make the road work, not a different destination"
    (inside the product screenshot, so the app copy too)
- **Person-first:** Greg's bio says "on the Autism spectrum". Ask Greg how he
  wants it said, then follow our person-first rule.
- **No path with times.** Nothing says what happens after "Get a free IEP
  review": who reviews it, how long, what we ask for.
- **No promises or limits** before the ask: free, no card, not a lawyer, who
  can see the records, how to stop.
- **The first screenshot is a chore:** "Confirm your IEP, 10 of 11 confirmed"
  reads as work before any reward. Lead with the finding a parent came for.
- **Small, low-contrast text** carries the trust content (the privacy line,
  the team subheading). Trust lines deserve full contrast.
- **"More coming soon" card** in the team row reads as unfinished; remove it.
- **"Text me the app"** asks for a phone number, with dense legal text, before
  any trust is built, and its SMS provider is being replaced (see #1). Move it
  later, or offer the store links.
- **Mobile screenshots show tap ratings** (Rough, Okay, Good); the family app
  moved to free-text logging. Retake them.
- **No proof yet beyond credentials.** The WEG partnership is the strongest
  proof we have; show it once WEG agrees how.
- **The firm path is one line** ("For advocates, teachers, or professionals").
  Families invited by a firm and firms deciding to buy both need their own
  entry.
- **Spanish** exists for the turning-3 pages but not for the home page.

## Color and readability

Rob's read on Dec 21, 2026: the advocate workspace (the WEG case file) feels
more readable and softer than the family app and this site. Three reasons:

- **The font.** This site is falling back to Times (see Broken above); the
  case file renders its sans serif at a comfortable size with generous line
  height.
- **A cool paper and one deep ink** (navy text on near-white) carry more
  contrast at small sizes than gray-brown text on cream.
- **Cream with burnt orange is now a recognizable pattern,** close to the look
  of Claude's own products and of many tools built with them. It reads as
  familiar rather than ours.

### Candidate palettes

Each keeps the amber Slingshot mark as the only orange, so the mark stays ours.

| Name | Ink | Paper | Accent | Reads as |
|---|---|---|---|---|
| Ink and paper | #1B2550 navy | #F5F6F8 cool white | #2F7F86 teal | Calm, capable; closest to the advocate workspace |
| Eucalyptus | #234B3F deep green | #F1F5F1 green white | #E8A87C apricot | Steady, growing; rare in edtech |
| Dusk | #33284A plum | #F5F2F7 lilac white | #E8B25E marigold | Warm without tan; distinctive |
| Harbor | #22364F slate | #F3F6FA blue white | #E2675B coral | Friendly, energetic; Propel-like |

One caution on Ink and paper: invited families see their firm's brand, and
WEG's is navy. A family palette that is also navy blurs where WEG ends and
Slingshot begins.

### How to choose

1. **Contrast first.** Body text at 4.5:1 or better on the paper, large text
   3:1; check the accent on white for buttons. Run a color-blindness simulator
   on the status colors (on track, disagree, missing): they must stay distinct
   from the brand accent.
2. **Distinctiveness.** Put each candidate's hero beside screenshots of
   Undivided, Highlighter, IEP Compass, Understood and Claude.ai, then view in
   grayscale and blurred. The one you can still pick out wins.
3. **Real screens.** Apply each to the hero, the invitation's first screen and
   the busiest screen (Grades and benchmarks). A palette that only works on a
   hero is out.
4. **Five-second test with parents.** Show each hero for five seconds; ask for
   one word, and "would you trust this with your child's records?" Include
   Spanish-speaking parents and families with fewer resources. Words we want:
   calm, capable, on my side.
5. **Beside a firm's brand.** Check the family app under WEG's navy and gold:
   the firm's brand leads, and Slingshot's palette must neither clash nor
   imitate it.
6. **Phone in daylight and dark mode,** since most parents will read on a
   phone.

## Related

- slingshot-iep: the B2C app branding and UX issue applies the same
  principles to the family app's first screens, starting with the firm
  invitation (`/iep/access`).
