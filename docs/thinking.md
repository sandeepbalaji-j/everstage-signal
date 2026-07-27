# Everstage Signal — the written argument

The five questions the brief asks, answered in prose.

This file is documentation. It is never imported by the app, never appears in the
build, and has no route. An earlier pass built these as screens inside the
prototype; that was wrong. A product does not explain itself to its own user in
its own navigation, and five essay routes sitting beside Pipeline and Queue made
the build look like a design deck wearing an application's chrome.

Every figure below is derivable from the fixtures in `src/data`.

---

## 1 · The problem

*Two asymmetries rather than one complaint, and the interval they open between a
fact existing and somebody acting on it.*

Nobody in this story behaves badly. That is what makes it hard.

### The rep's side

Priya Raghavan carries 19 open deals. On 20 February she was on a Meridian call
for 41 minutes. At 00:31:47 Ravi Menon mentioned that Sandra had been talking to
somebody else, and then spent the next four seconds putting it away again. Priya
heard it. She also had another call at two.

The nuance is hers, and so is the cost of recording it. Her commission is
computed from stage, forecast category, probability and close date. None of
those four fields is where "a competitor was named" goes. Writing it down costs
her time she does not have. Writing down what it means costs her a Commit. She is
not disorganised; she is reading the incentive correctly.

### The manager's side

Daniel Okoye has 8 reps and roughly 150 open deals. Before his Monday review that
is 30 seconds each. He needs precisely the nuance Priya has, and every route he
has to it ends in asking her to type it into a form.

He pays for not knowing. She pays for telling him. Exhortation, training and a
tidier form have all been tried against this and they fail for one reason: each
of them asks the person holding the information to absorb the cost of moving it.

### What actually failed

The convenient diagnosis is that the CRM was incomplete. On Meridian it was not.
Negotiation, Commit, $72,000, close date 20 March — accurate on 14 February, and
still accurate on 17 March. The record was not wrong. It was old in the one place
that mattered.

The failure is an interval. The fact existed at 13:31 on 20 February. Somebody
able to act on it found out on 18 March. That is 26 days in which nothing was
hidden, nobody lied, and the number on the board stayed at $72,000.

Closing that interval is the whole product. Not more fields and not better
fields. The same evidence, in front of the person who can use it while it is
still worth something. Run the same nine weeks with the interval closed and
Daniel has it on 25 February: 5 days rather than 26.

**Where this is in the build:** `#/compare`. The two rails are the same evidence
on the same scale. The distance between them is the argument above, measured.

---

## 2 · Assumptions

*Seven claims the design rests on, each written so you can tell when it has
turned out to be wrong.*

Every one of these could be false. None of them is a matter of taste, and each
names the observation that would kill it.

**1. Calls are recorded and email is connected.**
The product reads real inputs and never infers a conversation it did not have
access to. Every signal in this build cites a recording, a thread, a calendar or
a field history.
*Disproved by:* a team where recording is off for half the reps. Signal would
then be reporting on the people who happen to be recorded, which is worse than
reporting on nobody.

**2. Reps are not lazy.**
They are rationally deprioritising work that is graded and not paid. Everything
else follows from taking that seriously: the design removes the cost rather than
adding a reminder.
*Disproved by:* a team that logs diligently into a CRM that pays them nothing for
it. If that is the population, the problem was never the incentive and a better
form would have worked years ago.

**3. Managers do not want more dashboards.**
They want fewer, better interruptions. Daniel's screen is 5 decisions with the
basis for the cap printed under it, not a view of everything.
*Disproved by:* a manager who asks where the full list is and keeps asking. The
overflow row exists partly to find that out.

**4. A rep will tolerate visibility she controls, and will not tolerate
visibility she does not.**
This is the load-bearing one. Priya sets the form and the timing of escalation.
She cannot set whether it escalates, and the screen says so before she chooses.
*Disproved by:* reps stop recording calls, or move the real conversation to a
channel that is not captured. That behaviour is measurable and it is the failure
mode to watch for.

**5. Deal counts per rep are in the teens to low twenties.**
Priya's 19 deals are a book you can read. The pipeline shows all of them in two
groups, with no pagination and no default filter.
*Disproved by:* a transactional team carrying two hundred deals each. The
pipeline becomes a filtering problem, and this design does not solve filtering
problems.

**6. First-line managers carry six to ten reps.**
Daniel has 8. That is what makes a weekly queue of 5 a real ten minutes rather
than a sample of a larger list.
*Disproved by:* a manager with thirty reps. Five stops being the week's decisions
and starts being a triage tool, which is the thing this queue is designed not to
be.

**7. Trust is earned in one direction only.**
The product may write facts. It may never write judgement. Stage, forecast
category, probability and close date are untouched on every screen in this build,
and the rep is told so weekly rather than once.
*Disproved by:* a customer who asks for auto-forecasting and means it. The answer
is still no, and losing that deal is the cost of the position.

**Where this is in the build:** the cold-start state. Assumption four is the one
that decides whether this product survives contact with a rep, and the cold start
is where it has to be true first, with no history to trade on.

---

## 3 · What is solved, and what is not

*Six things built and nine deliberately left out, each exclusion with the reason
it was left.*

The right-hand column is the more interesting one. Deciding what a product
refuses to do is the question actually being asked.

### Solved

- The after-call record. The call is written up field by field, without the rep
  typing it, and the four fields it refuses to touch are named on the same
  screen.
- The drafted follow-up, shown in full, with the call segment behind each
  paragraph rather than a claim that it was grounded.
- Signal detection with evidence attached. Every claim carries a verbatim and a
  timestamp, and the verbatim expands to what was said around it.
- Rep-controlled disclosure with an escalation clock that runs from the call
  rather than from the decision, so deferring the decision cannot defer the
  escalation.
- The manager's weekly queue. Five decisions, ordered by how little time is left
  to act, with the ordering rule printed rather than implied.
- Correction that changes a rule, with the scope of the change shown before it is
  confirmed and what does not change shown beside it.

### Deliberately excluded

- **Forecast auto-write.** A wrong stage is worse than a missing one, and it is
  wrong in a way that takes a quarter to find.
- **Deal scoring and health percentages.** A score invites arguing with the score
  instead of reading the evidence underneath it.
- **Rep leaderboards and activity ranking.** Ranking people by activity reliably
  produces activity.
- **Coaching and call scorecards.** The moment the product grades how she ran the
  call, she stops recording calls, and every other feature here dies with the
  input.
- **Admin configuration.** Genuinely necessary, and it would take the prototype's
  whole surface area to show badly.
- **A VP roll-up.** It turns a decision queue into a reporting surface, and the
  reporting surface already exists in Incentives.
- **Mobile beyond the after-call moment.** One thing happens in a car park. The
  rest is reading and deciding, which is desk work.
- **Anything that fires during a live call.** A prompt in someone's ear while a
  buyer is talking is a different product carrying a different risk.
- **Real-time alerting of any kind.** Arriving after the decision makes it noise;
  arriving during the conversation makes it interference. The weekly rhythm is
  the honest middle.

**Where this is in the build:** `#/manager/queue`. The cap is the clearest thing
built out of a refusal. Five is what ten minutes holds, and the eleven underneath
it are visible rather than discarded.

---

## 4 · Where AI helps, and where it gets in the way

*Three things it is genuinely good at, and five places the design had to be built
around what it cannot do.*

The interesting half is the second one. Each of those five is a screen in this
build rather than a caveat about one.

### Where it helps

**Retrieval over recall.** On 12 January Ravi said the fiscal year starts in July
and he wanted this live and proven before then. Priya did not remember that on 20
February. The drafted follow-up did, and the paragraph that uses it carries the
January segment directly underneath.

**Noticing absence.** Nothing booked. Nobody replied. A buyer invited to five
calls who has attended none of them. Absence is the hardest thing for a person to
notice and the easiest thing for a machine to check, and on this book it is the
strongest predictor there is.

**Writing down what was said.** Not improving it, not condensing it into
something more decisive. Writing it down, with the timestamp, so it can be
checked.

### Where it gets in the way

**It cannot know it is wrong**, so correction is a first-class screen rather than
a thumbs-down. The Halberd signal renders at exactly the same weight as the
Meridian one, because the product does not know which of the two it got right,
and styling them differently would be it claiming a certainty it does not have.

**A low-confidence tier trains people to skim**, so there is no such tier. Below
the bar the product says nothing and lists what it held back with the reason. Two
silences this week, withheld for different reasons, which is what makes it read
as judgement rather than a special case.

**A suggestion that arrives after the decision is noise**, so the escalation
clock counts from the call rather than from the moment the rep opens the screen.
On Meridian that is 120 hours from 20 February, and no amount of not looking at
it moves the date.

**Summarisation flatters itself**, so every claim carries a verbatim and the
verbatim expands to the three lines either side. The quote on its own is four
seconds wrapped in reassurance. The context either side of it is how the rep
decides whether the product is right, and it is also the honest answer to how she
missed it.

**Judgement is not a retrieval problem**, so stage, forecast category,
probability and close date are never written. Those four are what Priya's
commission is computed from. The moment the product touches them it is
negotiating her pay, and every other write it makes becomes suspect.

**Where this is in the build:**
`#/rep/signal/sig-hal-competitor/correct`. A product that cannot be corrected is
a product that has to be right. This is the screen where being wrong is
survivable, and where the rep can see exactly how far the correction travels.

---

## 5 · Trade-offs

*Seven decisions stated as what was chosen over what, what it cost, and why the
cost was worth paying.*

Each of these is a real loss. A trade-off with no cost on the other side of it is
a feature list.

**No severity colour anywhere**, over a red, amber and green scale on deals and
rows.
*Cost:* slower scanning at density. The eye has nothing to jump to, and a
reviewer's first impression is that the screen is quiet.
*Why:* a traffic light makes the product's uncertainty invisible. Amber is a
claim about how worried to be, and this product does not know that. Size, weight
and space carry the hierarchy instead, and they degrade honestly when the product
is unsure.

**Rep-controlled disclosure with an automatic escalation**, over straight to the
manager the moment a signal fires.
*Cost:* the rep can delay. Meridian sat with Priya for 120 hours before it moved,
and in a worse case that is 5 days a manager did not have.
*Why:* a product that reports on people gets deleted by the people it reports on.
The delay is what buys the recording staying on, and the clock means the delay is
bounded rather than negotiable.

**No confidence score on screen**, over a percentage beside every signal.
*Cost:* reviewers ask for one. It is the first thing that looks missing, and it
makes the product harder to defend in a room.
*Why:* a number invites arguing with the number instead of reading the evidence.
The tier still exists and still does work: it decides whether to speak at all.
The held-back list is where you can watch it deciding.

**A weekly queue of five**, over a real-time feed of everything that fired.
*Cost:* something urgent on a Tuesday waits until Monday, or sits in the overflow
and is never opened.
*Why:* ten minutes is five decisions. A feed with sixteen items in it is a
dashboard by another name, and Daniel is back to thirty seconds a deal, which is
the condition the product exists to fix.

**Writing facts and never judgement**, over writing the forecast fields too.
*Cost:* the CRM hygiene claim is smaller than it could be. Stage, forecast
category, probability and close date stay manual, and those are the four a RevOps
buyer asks about first.
*Why:* they are what her commission is computed from. A product that moves them
is negotiating her pay, and the first time it is wrong every other write it has
ever made becomes suspect.

**One mobile surface**, over a mobile app covering the product.
*Cost:* everything except the after-call moment needs a desk, and a rep between
meetings cannot triage from a phone.
*Why:* the after-call moment genuinely happens in a car park. The rest is reading
evidence and deciding, which is desk work, and a phone version of it would be a
worse desk rather than a second surface.

**Managers see every recording**, over rep-controlled access to the evidence
itself.
*Cost:* the strongest version of the privacy promise is gone. What replaces it is
weaker and harder to put on a slide.
*Why:* any admin can flip that permission in a real deployment, so the promise
would not survive its first security review. What is left is true: the manager
opens what he likes, and the rep sees that he did.

**Where this is in the build:**
`#/rep/signal/sig-mer-competitor/decide`. Four of the seven meet on one screen:
the clock, the absent confidence score, the fields that stay hers, and the fact
that her number does not move either way.
