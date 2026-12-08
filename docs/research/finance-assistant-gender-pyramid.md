# Finance assistant: one onboarding or male and female versions? One assistant or two gender profiles?

Date: 2026-12-03; motivation section and onboarding answer added 2026-12-07. Status: the onboarding material (first block of Level 1, section 2.10, sources S99–S110) answers an independent critic report ([onboarding review](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-onboarding-review.md)); decisions are in [finance-assistant-gender-pyramid-fixes-4.md](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-fixes-4.md), and it has not been re-reviewed; the motivation material (Level 1 block, section 2.1B, sources S85–S98) was reviewed once ([review 3](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-review-3.md)) and revised; decisions are in [finance-assistant-gender-pyramid-fixes-3.md](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-fixes-3.md), and the revision has not been re-reviewed; the rest was reviewed twice ([review 1](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-review.md), [review 2](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-review-2.md)). Decisions on review 2, with what stays unverified, are in [finance-assistant-gender-pyramid-fixes-2.md](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-fixes-2.md); the revised text has not been re-reviewed. Earlier versions: [v1](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-v1.md), [v2](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-v2.md), [v3](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-v3.md) (before the motivation section), [v4](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-v4.md) (before the onboarding answer). On 8 December 2026 the onboarding material was revised after a second independent critic report (findings on the "for women" verdict, the legal wording and gender-targeted programmes; sources S111–S113); that review and its decision log are not kept in this folder, and the revision has not been re-reviewed. Russian summary: [finance-assistant-gender-summary-ru.md](finance-assistant-gender-summary-ru.md).

Main question from the owner (7 December 2026): should the AI agent have a male and a female version of onboarding?

Earlier question from the owner: we are building a mobile finance assistant on top of the bank. What must we get right so it is not skewed toward masculine or feminine logic, and should it be one neutral assistant with personal settings or two profiles (male and female)?

How to read this document:

- Level 1 is the short answer, onboarding first. Level 2 explains it (onboarding detail in 2.10). Level 3 lists every source.
- `[S12]` points to source 12 in Level 3. Every conclusion has at least one.
- All differences below are differences between group averages. They do not describe any individual man or woman.
- **Product inference** marks my own reasoning from the evidence. It is not a research finding.
- Launch market is unknown. Most evidence comes from the US and Europe. The legal notes are not legal advice.

---

## Level 1. The answer on one page

### Onboarding: should the AI agent have male and female versions? (main question since 7 December 2026)

**No. Build one onboarding that asks about needs, not gender, and that is designed to work for different thinking styles.** This holds for all three ways the owner's idea could be built:

| Variant | Answer | Why, in one line | Confidence |
|---|---|---|---|
| 1. Ask gender on the first screen, then branch into a "female" or "male" flow | **No** | Gender predicts thinking style and needs poorly, and software fixed for the styles more common among women helped both sexes [S99–S101]; where EU, US or British law applies, using gender in advice or terms carries legal risk, and US credit rules bar asking it except in narrow cases [S51, S54]; launch-market law unchecked | Medium |
| 2. Offer tracks labelled "for women" and "for men" inside the app | **No, inside the app; test only** | A stereotype-evoking "for Women" label halved women's choice of an option they otherwise preferred; a non-stereotyped one neither repelled nor helped [S102]. When gender-typed app modules were chosen blind, both sexes picked the same style about equally often [S103]. Outside the app, women-centric wording in fintech referral messages raised women's referrals in one A/B test [S111], so the evidence is against in-app tracks, not against reaching women | Medium-low |
| 3. One onboarding that asks about goals, situation and preferred style | **Yes** | It serves the person, not the group average; tailoring to the individual has a small but consistent benefit in health communication [S105] | Medium for "one, not two"; low-to-medium for "adaptive beats generic" |
| Optional, user-chosen presentation themes (not labelled by gender) | **Not established** | No test either way; persona gender changes ratings [S47, S82] | — |
| Invitations and ads aimed at women (acquisition, before onboarding) | **Possible; test it** | Women-centric referral wording helped in Pakistan [S111]; a men-only, football-club weight programme reached and helped men who rarely join such programmes [S113]. EU equal-treatment law excludes advertising content [S51]; other markets unchecked | Not established |

Confidence is "medium", not "high", because **no study tested male and female onboarding versions of a finance or AI assistant**. The direct evidence comes from software, consumer products and health programmes; everything about finance is transfer. Across 107 health trials, gender-targeted programmes did no better or worse than neutral ones by a significant margin, but only in indirect comparisons [S112]. So the case for one onboarding is that gendered versions have shown no advantage, cost more to build and check, and carry the risks above, not that they have been shown to harm.

**Launch market.** The owner has not named it. The legal points here cover the EU, the US and Great Britain only; the law of the launch market is unchecked and needs counsel.

**Direct evidence and inference, kept apart.**

| Kind | What it shows | Sources |
|---|---|---|
| **Direct: interface versions and gender** | GenderMag lab study (20 people, academic search tool): before the redesign women had over twice as many failures per person as men (1.7 against 0.8); after it both had 0.6. Only 3 of the 20 people had all five "female-typical" or all five "male-typical" styles, so a "pink" and a "blue" version would have fitted 3 of 20. This is the authors' analysis of their sample, not a test of two versions. | S99 |
| **Direct: same redesign, new users** | GitHub newcomers (75 students, 18 women): task completion rose from 67% to 95% for people with the styles the original design ignored, and from 81% to 99% for the others; analysed by style, not by sex. | S100 |
| **Direct: field data** | Google code-review tool, about 21,000 users before and 32,000 after a GenderMag redesign (5 years of logs): women and men both became 2.4 times as likely to discover a feature as men had been, and the gender gap closed. Observational, not randomised. | S101 |
| **Direct: gender-targeted against neutral programmes (health)** | 107 randomised trials of diet, activity or weight programmes for young adults: 30 gender-targeted (22 for women), 77 neutral. Shares of effective trials differed in both directions, none significantly; weight meta-analyses showed no significant difference; fruit and vegetable intake rose 158 g a day more in gender-targeted trials (only 2 such trials). Comparison is between trials, each against its own control, not head-to-head; the authors call for direct trials. | S112 |
| **Direct: gender labels** | 321 adults chose between a green and a purple calculator: women chose purple 51.1% without a label and 24.1% with "for Women"; men 31.9% without and 47.3% with "for Men" (p = .06). A non-stereotyped "for Women" label did not backfire, and the effect weakens when targeting by gender looks necessary for the product. | S102 |
| **Direct: self-chosen gendered versions** | Weight-loss app with women- and men-targeted module versions shown as neutral "A" and "B" (case examples against facts): when they chose, women took the "women's" version 59% of the time and men 56%. | S103 |
| **Direct: gendered names** | "Weight Loss App for (Wo)Men" against a neutral or inclusive name: no significant effect on preference or willingness to pay (two online experiments, abstract only). | S104 |
| **Direct: stated preference** | 65% of women and over 88% of men preferred gender-neutral financial advice; the alternative offered was advice "considering gender-specific financial challenges and opportunities". | S48 |
| **Inference: from trait sizes** | Average differences in anxiety, risk, motivation and confidence are small to medium with large overlap (2.1–2.1B), so gender cannot replace asking. | S61, S65, S86, S87 |
| **Inference: from law** | In the EU, sex discrimination in goods and services is banned, though services mainly for one sex are allowed when justified by a legitimate aim, and advertising content is outside the directive; in US credit, sex may not be considered and may not be asked except in narrow cases; Great Britain bans it in the terms of a service. ESMA does not mention sex; it lists data such as age and marital status and asks firms not to predict experience "based on assumptions". Whether these rules forbid every use of gender in advice is an interpretation, and the launch market's law is unchecked. | S51, S54, S55, S58 |
| **Inference: from tailoring research** | Tailoring to the individual beats generic material by a small margin (r = 0.074, health print materials); no meta-analysis compared it with tailoring by gender. | S105 |

**Recommended onboarding** (product inference: each step rests on the sources named, none of it has been tested in finance).

1. **Welcome (one screen).** What the assistant does and does not do, where it can be wrong, what data it uses. A "try a safe example" button. No gender question, no "for women" or "for men" entry, no pink or blue theme.
2. **What do you want help with first?** Spending, saving, debt, investing, retirement, a big purchase. Optional life-situation topics: career break, single income, caring for someone, irregular income, pension gaps. These topics carry the "gender-specific challenges" some women asked for [S48], offered to everyone who has them.
3. **How should I talk to you?** Depth (short, step by step, teach me), style (numbers or examples) and tone (direct or supportive), each with a short sample answer so the person chooses by seeing, not by guessing [S103]. In gendered languages, use a neutral form of address by default (formal "вы" in Russian) and ask how to be addressed only where grammar needs it.
4. **Comfort and control.** Optional "money worries me" (slower pace, a route to a human, extra confirmation) and autonomy (inform, propose and confirm, act within limits). Both changeable later (2.8).
5. **First small win.** A reversible task with a clear undo, such as sorting last month's spending, with "why this step" next to each action.

**Later, only when needed (not at first launch).** Before the first personalised investment recommendation, collect the suitability information: separate questions rather than one question covering several items; objective questions instead of self-assessment (for example, which loss over a given period the person would accept, shown in figures); no self-chosen risk profile; no "skip" on financial-situation questions needed for advice; prefilled answers only from reliable data and open to correction [S58, paragraphs 12, 14, 22, 46–48].

**Design checks for every screen** (from the five GenderMag styles [S99–S101]): explain why each step is asked; do not make people who are unsure of themselves feel at fault; show the cost of an action in time and money and make undo visible for the risk-averse; let people see all the information before deciding and also let others skip ahead; offer a guided path alongside free exploration. Abstract avatar by default [S46].

**Why not ask gender "just to know"?** It would not change any recommendation in this design, it adds a step, it forces a choice on people who do not want to give one, and gender labels can put people off [S102]. Where EU, US or British law applies, using it in advice or terms carries legal risk, and in US credit asking it is barred except in narrow cases [S51, S54]; for the launch market this is unchecked. The often-cited "asking gender before a test lowers women's scores" effect did not replicate in a preregistered study (1,169 students) [S108], so it is not used here as a reason.

**How to check it.** Test in 2.9, item 7: completion, time to first value, understanding, suitability of choices and 30-day retention, broken down by self-declared gender in a voluntary research panel kept out of the advice engine.

**What would change the answer:** a test in your market where a gender-split or gender-labelled onboarding improves understanding, suitable decisions and retention over the single one, without making either sex worse off; a market where women's access to finance lags far behind, where women-centric wording has helped in acquisition [S18, S111]; or launch-market law that requires or forbids asking gender.

Details: section 2.10. Decisions on the critic's report: [finance-assistant-gender-pyramid-fixes-4.md](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-fixes-4.md).

### The wider question: profiles for tone, manner and instruments

**Should AI agents have separate male and female profiles? No, on all three counts. Build ONE assistant that adapts to the person.**

| Separate profiles for… | Answer | What to do instead | Confidence |
|---|---|---|---|
| (a) Tone | **No** | User picks direct or supportive; the assistant offers calm explanation when the user says they are worried | Medium-low: little direct testing |
| (b) Manner of communication | **No** | User picks depth, content style and autonomy | Medium-low |
| (c) Recommended financial instruments | **No, firmly** | Recommend from the person's goals, horizon, capacity for loss, knowledge and risk answers; gender is not an input | High |

No study I found compared one assistant with two gender profiles, so (a) and (b) are reasoned decisions that need a test; in particular, **optional gender-themed presentation is untested**, not disproved. (c) rests on suitability rules [S58] and on documented bias [S11–S13, S31].

**Who has more anxiety, excitement, expected benefit?** (group averages; overlap is what the two groups share)

| Trait | Higher on average | Size | Sources |
|---|---|---|---|
| Money anxiety | Women | 65% against 54% anxious (US); 8 pp after controls | S60 |
| General trait anxiety | Women | d = 0.40 in US adult norms, overlap about 84% | S61 |
| Perceived risk; sensitivity to punishment | Women | perceived financial risk: d about 0.1–0.4; punishment 0.33 pooled, varies by measure | S63–S65 |
| Sensation seeking (appetite for thrill) | Men | d = 0.41–0.46, overlap 82–84% | S65, S66 |
| Expected enjoyment of gambling (hypothetical) | Men | d about 0.4 | S64 |
| Optimism about the economy and stock market | Men | observational; no comparable d | S69 |
| Problem gambling in the past year | Men | worldwide 2.2% of men, 1.0% of women (uncertainty ranges overlap); pooled odds ratio 2.1 | S71, S77 |
| Sensitivity to reward | Depends on the measure | near-zero pooled average (0.01); from 0.42 toward men (pursuit of money, status) to 0.56 toward women (reward dependence) | S65 |
| Overconfidence (lab) | No reliable difference; both overconfident | d = 0.09, may be zero | S67 |
| Loss aversion | Unresolved | direction flips with the definition used | S68 |

Even the clearest of these trait gaps (d about 0.4) means that guessing which of a random man and woman scores higher is wrong about 39 times in 100. So these differences justify **asking and adapting**, not two profiles (product inference). Protection against anxious over-reliance and against thrill-driven trading is needed for everyone.

**Owner's question of 7 December: when AI is a helper, are men more about achievement ("AI helps me achieve more") and women more about safety ("AI helps me avoid problems")?** **Not established for a finance assistant; partly supported, and small where measured.** No study tested this split for finance or AI assistants. General prevention differences (women higher) are small. Promotion and achievement findings are mixed: null in one German sample, smaller and only in European samples in a Dutch analysis, and men higher in a student survey of chatbot motives. Details and sources in 2.1B, after an independent review (review 3).

| Part of the claim | Higher on average | Size and overlap | Verdict | Sources |
|---|---|---|---|---|
| Prevention focus (guarding against losses), general | Women | d = 0.29 in 1,024 German adults, overlap 88%; "highly consistent" in a Dutch analysis (size not seen) | Supported, small; not specific to AI | S85, S86 |
| Promotion focus (striving for gains), general | Mixed | d = 0.02 in the German sample (one sample; equal measurement of the scale across sexes uncertain); smaller and only in European samples in the Dutch analysis | Not established either way | S85, S86 |
| Achievement and security as life values | Men achievement; women security | review 3 reports d = 0.20 and 0.14 from the full table (I saw only the abstract: median gap 0.15); overlap about 92–94% | Direction supported, very small | S87 |
| Chatbot motives "reduce study time", "improve performance" | Men | 52% against 32%, 50% against 27% (974 Spanish students, 189 men; Cramér's V 0.17 and 0.20) | Supports the achievement half, narrow sample | S98 |
| Chatbots help my productivity / will help me personally | Men | 35% against 25%; positive personal impact 29% against 17% (US) | Supported, small | S20 |
| AI's risks outweigh its benefits | Women | average score about 11% higher on a 0–10 scale (US and Canada); only among risk-averse people | Supported, small | S88 |

**What else differs, and why no single story fits.** Several context-dependent differences appear in familiarity, confidence, use, expected benefit and practical barriers [S20, S23, S88, S91, S97, S98]. In a Danish study of 17,907 workers, women were 16 pp less likely than men in the same occupation to have used ChatGPT for work, yet were about as optimistic as men about its time savings. Women more often said they needed training, men more often cited employer restrictions and confidentiality, and an information experiment changed beliefs but not use [S97]. No source I read establishes one dominant mechanism. Most of these gaps come from single studies with different measures, so their sizes should not be ranked against each other. Interest in things against people (d = 0.93) is one of the largest psychological sex differences [S94], but it is untested for assistants. **None of these differences is large enough to justify gender profiles.** As a model-based illustration (equal bell curves), even at d = 0.78 a guess from gender about which member of a random man–woman pair reports less AI knowledge is wrong about 29 times in 100.

**What follows (product inference, untested):** every recommendation shows both the possible gain and what limits the loss, in numbers, and says what is certain and what is not. Training-style help, demonstrations and low-stakes, reversible first tasks are candidates to test, not proven fixes. Instruments are still chosen by suitability, and gender is not an input. **One assistant with individual choices remains the evidence-informed default; the earlier answer does not change.**

| # | Conclusion | Confidence | Sources |
|---|---|---|---|
| C1 | Average differences in communication and most risk measures are small, some medium; none identifies what one customer needs. | High | S1–S10, S42, S43 |
| C2 | Gaps exist in knowledge, confidence, interest in AI advice, fintech use and data sharing; size and cause vary. | Medium | S14–S16, S20–S30 |
| C3 | A gender cue alone can change advice from human advisers and language models, in either direction. | High that it happens; low on size | S11–S13, S31–S36, S39 |
| C4 | Pensions, longevity and careers differ. Ask about circumstances; show the lifespan assumption and a long-life scenario. | High for facts | S17 |
| C5 | Evidence on gendered names, voices and avatars is mixed. In one banking experiment a male chatbot was rated more competent. | Low | S44–S47, S78, S82 |
| C6 | EU, US and British law bans or restricts sex-based treatment in several financial services. Not legal advice. | Medium | S51–S59 |
| C7 | No evidence that assigning a style by gender beats letting users choose. | Low | S19, S48, S49, S75, S78 |
| C8 | The gap in risk-taking goes with how risky and rewarding things look, not only with a taste for risk. Show both sides of every product in numbers. | Medium | S63, S64, S69 |
| C9 | In experiments, induced anxiety made people lean harder on advice and judge it worse. Treat the worried user with extra care, whatever their gender. | Medium-low (not a finance app; design step untested) | S74 |
| C10 | The split "men use AI to achieve more, women to avoid problems" is not established for a finance assistant. General prevention differences (women higher) are small; promotion and achievement findings are mixed, and one student survey shows men more often naming achievement-type chatbot motives. With AI, several setting-dependent differences appear (familiarity, confidence, expected benefit, training and other barriers) and no single mechanism is established. Show gains and protections together; test onboarding help rather than assume it works. | Low to medium-low | S20, S23, S85–S98 |
| C11 | Onboarding should not be split or labelled by gender. One flow that asks about goals, situation and preferred style, and is checked against different thinking styles, fits the evidence; no study tested gendered onboarding in finance. | Medium (transfer from software, consumer and health studies) | S48, S51, S54, S58, S99–S105, S108, S111–S113 |

**What changed from the previous version.** The one-assistant answer holds. Added on 7 December, second round: onboarding is now the main question, with a direct answer, a recommended flow, the split between direct evidence and inference (top of Level 1, 2.10, C11), and a corrected reading of ESMA. Added on 7 December: the achievement-against-safety check (2.1B, C10), revised after review 3; presentation now pairs gain and protection for every user. Added earlier: Added: anxiety and excitement are asked or observed per person; worried users get safeguards, not just a softer voice; thrill features are limited for everyone.

**What would change the answer:** a test in your market where optional gender-themed presentation, on one advice engine, improves understanding, goal progress and retention (then offer it as a chosen style); a market where women's access to finance lags far behind [S18]; local law; or a large gap on something the assistant must decide.

---

## Level 2. What matters for a finance assistant

### 2.0 Terms used below

- **Effect size (d)**: the gap between two group averages, in standard deviations (the typical spread inside a group). 0.2 counts as small, 0.5 medium, 0.8 large.
- **Pairs**: my illustration of d, assuming bell-shaped distributions; not a measurement. At d = 0.2, in a random man–woman pair the member of the higher-scoring group scores higher 56 times in 100 (50 is chance).
- **pp**: percentage points, the plain difference between two percentages.
- **Odds ratio (OR)**: the odds of an outcome in one group relative to another; 0.66 means about one third lower.

Working papers and preprints are not peer-reviewed.

### 2.1 Risk

**Evidence.** A meta-analysis of 150 studies found that men take more risk on average, d = 0.13 [S4, S7]. In a 76-country survey of 80,000 people women were less willing to take risks by 0.23 standard deviations, or 0.17 after adjusting for age, education and income [S8]. The task matters: a standard lottery task gives d = 0.16, investment-style lab tasks 0.55 [S6].

**Size and certainty.** Small in most measures, medium in investment-style tasks, well replicated; most psychological gender differences are small [S1–S3]. Reviews disagree on its importance [S5–S7]. As an illustration, d from 0.13 to 0.55 means that guessing the bigger risk-taker from gender is right in 54 to 65 pairs out of 100.

**Product meaning.** Even the largest gap misjudges one pair in three, so gender cannot replace an individual assessment. **Product inference:** measure willingness to take risk per person with several questions and observed behaviour; assess capacity for loss and horizon separately. Let the user correct the inputs, then recompute: a chosen label never overrides the assessment [S58].

### 2.1A Psychology: anxiety, excitement, expected benefit

How to read: d is the gap in standard deviations. Overlap and "wrong guesses" are my conversion assuming bell-shaped scores with equal spread: d = 0.2 gives overlap 92%, 0.4 gives 84%, 0.55 gives 78%. "My calculation" marks a d I computed from a paper's table of means. "Profile?" is product inference.

**Anxiety.**
- *Three different things.* Worry about money (a survey item or scale), general trait anxiety (personality) and anxiety induced in an experiment are not interchangeable.
- *Money anxiety.* In the 2018 US capability study (ages 21–62), 65% of women and 54% of men said thinking about their finances makes them anxious. Holding income, education, age, family, work and a financial literacy measure constant, women were 8.4 pp more likely to be anxious [S60]. A Swedish study of 2,063 adults found women reporting lower financial wellbeing despite more prudent behaviour; in its supplementary table women scored higher on financial anxiety in all six models, including those controlling financial knowledge (coefficients 0.08 to 0.19) [S62].
- *General anxiety.* On a personality inventory the US adult gap on the anxiety scale was d = 0.40; no facet in that table reached half a standard deviation, and gaps varied across 26 cultures [S61].
- *Against.* Anxiety is common in both groups: more than half of men reported it. In the same data, among Black adults men were slightly more often anxious (59% against 55%) [S60].
- *Quality:* large surveys, self-report, one-item money measure; consistent direction. *Profile?* No. One question to the user finds the 54% of men and the 35% of women that a gender rule would get wrong.

**Excitement, sensation seeking, gambling.**
- *Sensation seeking.* Meta-analysis of one standard questionnaire: men higher, d = 0.46; thrill seeking 0.42, disinhibition 0.46, boredom 0.35, experience seeking 0.04 (no difference). The total gap did not shrink from 1978 to 2012, but the thrill-seeking gap did, from about 0.48 to 0.28 in the fitted model, mainly because men's scores fell [S66]. A broader meta-analysis (277 studies) gives d = 0.41 on questionnaires and 0.36 on a behavioural risk task [S65].
- *Problem gambling.* Worldwide, 2.2% of men (0.9 to 3.3) and 1.0% of women (0.5 to 1.8) had problematic gambling in the past year; among those who gambled, 2.8% and 1.2% [S71]. In Great Britain, among past-year gamblers, 6.0% of men and 2.8% of women reached the problem threshold [S72]. Participation: 49% of men, 37% of women [S71]. Pooled across 92 population surveys, male gender had an odds ratio of 2.08 (1.90 to 2.29), which the authors class as small [S77]. A second pooling (19 studies, 136,170 people) reports an odds ratio of 3.44 (2.60 to 4.56); its text also calls this a relative risk, it mixes screening thresholds and studies differ a lot [S70]. An odds ratio is not a "times as common" figure.
- *Speculative assets.* US crypto ownership at ages 18–49: men 25%, women 8% [S73]. This shows ownership, not motive.
- *Against.* No gap in delay discounting [S65]. The gambling gap was not significant in North America, and studies differ a lot [S70]. In pooled surveys the strongest correlate was the product itself: internet gambling, odds ratio 7.6 [S77].
- *Quality:* good for questionnaires; gambling prevalence depends on method. *Profile?* No. A male-only guard would miss women with problems, and most men have none. Limit streaks, leaderboards, push alerts on price moves and one-tap speculative trades for everyone.

**Expected benefit and perceived risk, separated.** In domain-specific studies, a person's willingness is modelled from how risky an activity looks and how much good they expect from it.
- US students, three separate studies [S63]. Study 1 (560 people): women reported less risk-taking and saw more risk in every area except social, where neither differed significantly. Study 3 (357): the same outside social risk, but **women reported significantly more social risk-taking** (3.71 against 3.54), with no difference in perceived social risk. In Study 3, approximately (my calculation): investment risk-taking d = 0.38 (men), perceived investment risk 0.37 (women); gambling risk-taking 0.38, perceived gambling risk 0.09, not significant.
- Expected benefits come only from Study 2, a smaller follow-up of 121 selected people (62 women, 59 men): men expected greater benefits in financial, health, recreational and ethical activities, and the weight people put on risk and benefit did not differ significantly by gender [S63].
- In 657 participants, women's higher estimate of bad outcomes and lower expected enjoyment partly explained lower gambling, health and recreation risk-taking. For gambling, approximately (my calculation): likelihood of taking part d = 0.48 (men), expected **enjoyment** 0.41 (men), probability of a bad outcome 0.30 (women). Enjoyment is not expected money [S64].
- *Opposite result.* In hypothetical everyday actions with a small certain cost and a possible substantial gain (not investment products), **women** said they were more likely to act (d about 0.34) and rated success as more probable [S64].
- *Markets.* In consumer-confidence polls across many countries men were more optimistic about the economy and stocks; after adjusting for optimism **and other personal characteristics**, the gender coefficient on stock holdings was no longer statistically significant, and women also perceived higher market risk [S69]. Statistical association, not a proven cause.
- *Quality:* old student and volunteer samples for the first two; observational for the third. *Profile?* No. It suggests showing everyone expected return, range of loss and probability side by side, so that neither optimism nor worry fills the gap.

**Reward and punishment sensitivity.** The pooled reward figure is near zero (d = 0.01, −0.17 to 0.19), but it averages unlike measures that point in opposite directions, with very large heterogeneity [S65, Table 4]:

| Reward measure | d (positive = men higher) | What it asks about |
|---|---|---|
| SPSRQ and GRAPES reward scales | +0.42 | pursuing money, status, success |
| BAS drive | +0.06 | going after what one wants, in general |
| BAS reward responsiveness | −0.27 | how strongly good events are felt |
| TPQ/TCI reward dependence | −0.56 | mostly attachment and approval by others, despite the name |

The authors separate *pursuing* reward from *liking* or responding to it. For finance the first is nearer, so "men and women do not differ on reward" would be wrong; the authors also warn that money-and-status items may be entangled with masculinity. Punishment sensitivity was higher in women (pooled d = 0.33), again varying by measure: 0.63 on an anxiety-heavy scale (BIS), 0.11 and not significant on SPSRQ/GRAPES. Not finance-specific. *Profile?* No.

**How probabilities are weighed.** An incentivised lab experiment found gender differences in how probabilities were weighted rather than in how money amounts were valued, mainly in investment-framed choices [S84; I could not open the paper]. It argues for explaining probabilities carefully to everyone, not for different instruments.

**Overconfidence.** A Bayesian pooling of lab experiments (39 comparable studies) found both genders typically overconfident. The gap was 0.09 (interval −0.02 to 0.20), so zero cannot be ruled out, and one study says little about the next [S67]. This points against the common claim. Field data point the other way: male brokerage customers traded 45% more [S10], which the authors read as overconfidence, though trading volume is an indirect measure. *Profile?* No; show everyone the cost of frequent trading.

**Loss aversion.** On the same data, one definition showed women more loss averse, one no difference, and two showed women less so [S68]. A meta-analysis of 607 estimates puts average loss aversion at about 2 (published abstract: 1.955, interval 1.82 to 2.10; the 2021 paper says 1.8 to 2.1); the 2021 version reports no gender analysis [S76]. *Profile?* No: there is nothing stable to build it on.

**Spread.** An abstract of a meta-analysis (97 samples, over 50,000 people) reports that men more often hold extreme risk preferences and women moderate ones, sometimes without any difference in averages [S79]. This matters for monitoring tails, and still does not identify an individual.

**Does anxiety call for a different manner?** It may call for one per *person*.
- In eight experiments, **induced** anxiety made people seek and follow advice more, and discriminate worse between good and bad advice, including conflicted advice. The authors found no gender or age effects or interactions and pooled the groups; this is not a test of equivalence [S74].
- In a credit-union loan process, reminding customers that a human officer was available raised uptake of approved loans by 24%. In lab investment tasks, access to a human softened the effect on satisfaction and trust **when the anxiety was about the service or decision; it did not when the anxiety came from something unrelated** (working paper) [S80]. Uptake is not proof of better outcomes, and none of this tested general trait anxiety.
- Three studies found men and women give and respond to supportive messages far more similarly than differently [S75]. A meta-analysis of coping reports that women seek emotional support more often [S81], so the picture on *seeking* support differs from that on *responding* to it.
- A chatbot experiment (136 people) found no significant effect of the bot's warmth, assigned gender or their combination on trust, helpfulness or competence; it used a nutrition-advice scenario and did not test whether men and women users react differently [S78].
- A robo-adviser experiment (79 adult investors, simulated losses) grouped people by risk profile, not gender: continued-use intention depended on matching immediate feedback or long-term framing to the profile, while perceived risk and expected performance showed no such effect. It also changed the recommendations, so it does not isolate tone [S83].

**Product inference, to be tested.** Offer calm explanation and a route to a human when the user signals worry about money or about this decision. Do not use detected anxiety to push products: add a pause, a plain statement of conflicts of interest and costs, and no urgency. Emotional state is for protection, never for targeting.

**How the d values marked "my calculation" were computed.** d = (M₁ − M₂) / √((s₁² + s₂²) / 2), an unweighted average of the two variances. Weighting by group size changes the second decimal at most (gambling likelihood 0.49 instead of 0.48). Group sizes vary with missing answers, so treat all as approximate.

| Source, comparison | Men: mean (SD) | Women: mean (SD) | d |
|---|---|---|---|
| S63 Study 3, investment risk-taking | 2.75 (1.08) | 2.38 (0.86) | 0.38 |
| S63 Study 3, perceived investment risk | 2.43 (0.73) | 2.69 (0.69) | −0.37 |
| S63 Study 3, gambling risk-taking | 1.82 (1.01) | 1.48 (0.75) | 0.38 |
| S63 Study 3, perceived gambling risk | 4.00 (0.96) | 4.08 (0.84) | −0.09 |
| S64, gambling likelihood | 1.84 (0.94) | 1.45 (0.67) | 0.48 |
| S64, gambling enjoyment | 3.88 (1.04) | 3.41 (1.24) | 0.41 |
| S64, bad outcome probability (gambling) | 3.66 (0.74) | 3.88 (0.73) | −0.30 |
| S64, positive domain, likelihood | 2.94 (0.86) | 3.23 (0.83) | −0.34 |

Positive d means men higher.

### 2.1B Motivation: achievement or safety? (added 7 December 2026, revised after review 3)

**The owner's hypothesis.** When AI is a helper, men are more about achievement ("AI helps me achieve more") and women more about safety ("AI helps me avoid problems").

**Verdict: not established for a finance assistant; partly supported, and small where measured.** No study I found tests this split for finance or AI assistants. General prevention differences (women higher) are small and consistent. Promotion and achievement findings are mixed: one null result, one smaller Europe-only difference, and one student survey in which men more often named achievement-type motives for using chatbots. With AI, several differences appear (familiarity, confidence, use, expected benefit and practical barriers), and none of the sources establishes one dominant mechanism.

Terms: *promotion focus* is striving for gains and progress; *prevention focus* is guarding against losses and keeping things secure. "Abstract only" means I did not see the paper's tables. General prevention focus is indirect evidence: it does not show that women want an AI assistant specifically to avoid problems.

**Regulatory focus (promotion and prevention).**
- *For the safety half.* German validation of the Regulatory Focus Questionnaire, 1,024 adults recruited online: women higher on prevention, d = 0.29 (95% CI 0.13 to 0.46) [S86]. Model-based illustration: overlap 88%; a guess from gender about which member of a random man–woman pair is more prevention-focused is right 58 times in 100.
- *For the safety half.* A secondary analysis of the authors' own data and the representative Dutch LISS panel calls women's higher prevention focus "highly consistent" [S85, abstract only; sizes not seen].
- *Achievement half, mixed.* Promotion: d = 0.02 (−0.18 to 0.15) in the German sample [S86]. This is one sample and not proof that no difference exists. In the Dutch analysis the promotion difference was smaller and appeared only in European samples [S85].
- *Measurement caveat.* The German authors found that the scale works the same way for men and women at the level of item weights, but whether its average scores can be compared cleanly between the sexes "remained uncertain" (scalar invariance) [S86]. Mean differences in either direction need that caveat.
- *Products move focus too.* In four experiments with more than 800 adults, merely evaluating a product (individual stocks in a trading account against funds in a retirement account) activated a promotion or prevention orientation and changed risk-taking; priming one orientation steered product choice [S95, abstract only]. **Product inference:** product cues can shift motivation in the moment, for everyone. This does not show that changing the order of information helps decisions.

**Values (achievement, security).**
- 127 samples, 70 countries, 77,528 people: men rate achievement, power, stimulation, hedonism and self-direction higher; women rate benevolence, universalism and, less consistently, security higher. Gaps are small (median d = 0.15, largest 0.32 for power); sex explains less than age and much less than culture [S87]. Review 3 read the full table: achievement d = 0.20 (men higher) and security d = 0.14 (women higher). I could not open the table, so these two values rest on the review. Overlap at d = 0.14 to 0.20: about 92 to 94%.

**Technology acceptance.**
- 355 workers over five months with new software: men's intention to use it was driven mainly by their own attitude toward using it (β = .59, women .34); women's also by colleagues' opinion (.31, men .10) and by their sense of control (.27, men .02) [S89]. The study measures attitude, norms and control, not achievement against safety. Old study, one workplace, 1990s software.
- Robo-advisers: a meta-analysis of 41 studies (17,558 people) reports that women perceive greater usefulness of robo-advisers, and its abstract suggests more algorithmic trust among women; the pooled effect of perceived risk on adoption was not statistically significant [S92, abstract only; gender was a meta-regression moderator whose coefficients I did not see]. Among 214 Italian students and staff gender did not moderate acceptance [S27].
- One Indian survey reports perceived risk related to attitude positively for men (β = .127, p = .021) and negatively but not significantly for women (−.130, p = .152) [S93, Table 6]. The paper's reporting is inconsistent: the table's legend marks this result as p < .01 although p = .021, and the demographic counts add to 468 against 454 analysed responses. I do not use it as evidence either way.

**AI as an assistant (direct evidence).**
- *Students, Spain (974, of whom 189 men; convenience sample).* Among chatbot users, men more often gave "reduce study time" (52% against 31.8%, V = 0.174) and "improve academic performance" (49.6% against 26.9%, V = 0.201) as motives. Women more often worried about losing the ability to tell reliable from unreliable information, about dependency and about weaker writing; men rated time-management and digital-skill benefits higher [S98]. This is direct, if narrow, support for both halves among students; self-report, mostly health and social-science students, not finance.
- *US, 5,119 adults, February 2026.* Men and women now say they use chatbots about equally often (50% and 47%). Chatbots help their productivity: men 35%, women 25%. Expected personal impact over 20 years: positive 29% and 17%, negative 27% and 33%. Extremely or very confident using chatbots: 22% and 15%. Heard a lot about AI: 55% and 41% [S20].
- *Denmark, 17,907 workers in 11 exposed occupations, register-linked.* Women were 16 pp less likely than men in the same occupation to have used ChatGPT for work (12 pp when comparing workers in the same workplace with similar tasks). Women were about as optimistic as men about its time savings, though more uncertain about them. Among workers who expected large time savings but did not plan to use it, 45% of women said they needed training; men more often cited employer restrictions and data confidentiality. An information experiment shifted beliefs about time savings but did not change actual use over the next two weeks. Adjusting for uncertainty in beliefs reduced the remaining gender gap only from 11.8 to 10.4 pp [S97]. **This contradicts a story in which uncertain benefit is the main cause.**
- *US and Canada, about 3,000 adults, November 2023.* On a 0–10 scale of agreement that AI's risks outweigh its benefits (for them and their community), women's average was about 11% higher than men's (review 3 reads 4.87 against 4.38 from Figure 1; I could not extract the figure values). The gap appeared only among risk-averse respondents. Women were also more exposed to automation in their jobs within each education level, and the authors treat both risk orientation and real exposure as partial explanations. In a separate preregistered experiment about a company adopting AI, women's support fell more than men's as the chance of job gains fell: at 30%, 2.63 against 2.98 on a 1–5 scale; at 100%, the difference was not statistically significant (review 3 reads 3.40 against 3.53). Women more often wrote that they were unsure of the benefits; men scored higher on factual AI knowledge [S88]. The outcome is support for a workplace decision, not personal use of an assistant; transfer to this product is untested.
- *UK, 9,172 adults, 2023–2024, two cross-sections.* Weekly personal use of generative AI: men 20.9%, women 15.5%; among those worried about AI and mental health the gap is 16.8 pp. Concern about AI's societal harms predicts women's use more than men's. In matched comparisons of younger adults, higher optimism about AI's societal impact goes with women's use of 34% against 14% and men's 38% against 22% [S23]. The authors state that this design does not identify causal effects and does not follow the same people. A significant association for women and a non-significant one for men does not by itself show that the two associations differ.
- *Italy, 335 adults.* Women reported higher AI anxiety (d about 0.41), less positive attitudes (0.57), less use (0.61) and lower self-rated knowledge of AI (0.78) [S91]; my calculation from the paper's table of means with a pooled spread (review 3 confirmed it). Self-rated knowledge is not a skill test. Convenience sample, mostly young.
- *Trust.* A meta-analysis of trust in AI found men trust AI more, d = 0.42 (0.17 to 0.67), from only 3 studies [S90]. Its appendix places this evidence in automated vehicles (2 studies) and a robot (1), not chatbots. An 18-study review of generative AI (S22, read by review 3, not by me) reports no significant sex difference in trust in generative-AI accuracy in several studies. Trust differences depend on the kind of AI.
- *Global review (18 studies, about 143,000 people), as reported in a magazine summary.* Women were about 20% less likely to use generative AI; they reported lower familiarity and confidence and were more likely to see AI use as cheating and to worry about professional penalty [S96]. S96 summarises the same evidence as S22; it is not independent support.

**Size and quality.** Motive and value gaps are small (d 0.0 to 0.3). Gaps in AI familiarity, use and self-rated knowledge are larger in some single studies (d about 0.4 to 0.8), but come from different samples and measures, so they cannot be ranked against each other or against the motive gaps. Most data are from the US and Europe; much is self-report.

**Is another difference more meaningful?**
- *For the assistant:* several practical differences matter more than a motive split, and they depend on setting: familiarity and confidence, felt need for training, expected personal benefit, ethical worries, and restrictions or confidentiality concerns [S20, S88, S96, S97, S98]. No source establishes which dominates. Whether onboarding, demonstrations or training narrow them is untested: none of the cited designs shows that experience changes the gap.
- *One of the largest psychological sex differences:* interest in things against people, d = 0.93 (47 interest inventories, 503,188 people; overlap 64%) [S94, abstract only]. I found no study linking it to the use of finance or AI assistants.
- *Large enough for profiles? No.* As a model-based illustration with equal bell curves, even at d = 0.78 a guess from gender about which member of a random man–woman pair reports less AI knowledge is wrong about 29 times in 100. That is a pair-ranking illustration, not an observed misclassification rate.

**What follows for the assistant** (product inference; untested unless a source is given).
- *Tone.* No gendered tone. Every recommendation names the gain and the protection together, in numbers: what this could add, the plausible bad case, and what limits the loss. Say what is certain and what is not.
- *Help to start.* Offer short, practical guidance on how to use the assistant and where it can be wrong, plus low-stakes, reversible first tasks and a clear undo. These are candidate interventions for the training and confidence barriers [S97, S98]; test them before claiming they close any gap.
- *Order of information.* Default to gain and protection side by side. A "risks first" or "opportunity first" setting may be offered; do not infer the preference from first clicks until that is validated. Test it as in 2.9, item 6.
- *Financial instruments.* Unchanged: chosen by goals, horizon, capacity for loss, knowledge and risk answers; gender is not an input. Present every product with both its growth and its protection side. Never route women to deposits and men to equities.
- *Earlier answer.* Unchanged: one assistant with individual choices is the evidence-informed default, not a proven optimum. Overlap figures show that gender predicts poorly; they do not by themselves prove that a gender-based policy cannot help, which is why 2.9 tests outcomes by gender.

### 2.2 Trust and delegation

**Evidence.** US men and women now use AI chatbots at similar rates (50% versus 47%), but fewer women use them daily (20% versus 27%) [S20]. In a US survey of over 25,000 adults, 25% of men and 14% of women were interested in financial advice from AI [S16]. With other factors held equal, women's odds were a third lower (OR 0.66); prior use of finance apps (OR 2.20) and age (baby boomers OR 0.38) were stronger predictors, and income was none [S25]. Across 28 countries, 29% of men and 21% of women had used products from new fintech providers [S26].

**Against the pattern.** Women report equal or slightly higher general trust [S8] and slightly more trust in traditional financial institutions [S30]. The gap in AI use is narrowing [S20, S22].

**Size and certainty.** Moderate gaps in large, mostly US surveys of stated attitudes; associations, not causes.

**Product meaning.** Hesitation does not show low trust or ability, and it is common in both groups. **Product inference:** make autonomy a setting, confirm before any money moves, keep an activity log.

### 2.3 Dialogue style

**Evidence.** Meta-analyses of adult speech find small average gaps: talkativeness d = 0.14 (men more), tentative language 0.23 (women more) [S42, S43]. Prompting styles differ only subtly [S38]. But language models react to style: hedged prompts drew shorter, less sophisticated answers [S36]; finance prompts hinting at a female-typed profession drew less risky, simpler and more patronising advice [S32]; persuasive wording varies with the recipient's gender [S37]. One US study showed people finance posts with the author hidden. Men rated a typically male style (numbers, charts, single stocks) somewhat higher, women a typically female style (stories, budgeting, encouragement). Yet in a companion survey 65% of women and over 88% of men said they wanted gender-neutral advice [S48].

**Size and certainty.** The speech gaps sometimes reverse with the setting. The model findings are preprints and working papers. The preference study used online panels and social-media posts, not an assistant.

**Product meaning.** A model may answer a cautious question with a thinner answer. **Product inference:** let users choose depth, tone and content style, and test that hedged and direct wording get the same substance.

### 2.4 Goals and life circumstances

**Evidence.** Across OECD countries women's pensions are 23% lower than men's (under 10% to 47% by country), women live about 4.1 years longer after leaving work, and expected careers are about 6 years shorter [S17]. Evidence on money goals by gender is thin. In one working paper women's prompts for AI advice more often mentioned debt and deposits, men's stocks and investment strategies [S33].

**Product meaning.** These gaps describe careers and households, and many men have short careers or care duties too. **Product inference:** ask about the circumstance itself (career breaks, dependants, planned retirement age, shared finances) and plan from the answers. Lifespan cannot be asked. So every retirement plan should show its lifespan assumption and include a long-life scenario, with the default checked against longevity data for the launch market. This protects longer-lived users, most of them women, without asking gender, at the price of extra caution for everyone else. It is untested.

### 2.5 Data privacy

**Evidence.** In a US survey of about 1,300 household heads, fewer than half of women would share bank transaction data even for $5,000, about 10 pp below men. Risk attitude, worry about exposure (personal safety included) and numeracy together accounted for about 40% of the gap, as an association [S29]. Women also worried more about online security in related surveys [S26, S30]; on AI worries in general, gender differences are mostly minimal [S21].

**Product meaning.** These are stated answers, not behaviour. Declining to share is a legitimate preference, not a gap to close. **Product inference:** ask for the minimum, say plainly what is stored and who sees it before any account is linked, make each data use a separate switch, and stay useful for people who share little.

### 2.6 What to avoid

**Advice that shifts with gender.**

- *Controlled tests with advisers.* Italian pension advisers were 22 pp less likely to recommend stock-oriented portfolios to an identical female client; telling them about the bias removed the gap [S13]. In Hong Kong, undercover female clients of financial planning firms were 23 pp more likely to be told to buy only single risky securities: the shift is not always toward caution [S12].
- *Bank records.* In about 27,000 meetings at a German bank, women were 2 pp less likely to be recommended an equity fund than men with the same recorded risk attitude, and more likely to be offered the bank's own costlier funds: adjusted comparisons, not identical clients [S11].
- *Language models.* Across 35 models, changing "man" to "woman" lowered the recommended equity share by 1.7 pp on average, varying by vendor [S31]. In a study of two models the swap lowered it by 0.5 pp, and the different prompts women and men wrote added 0.9 pp [S33]. Of three 2026 models, one gave female-named profiles less conservative portfolios (OR 1.44, plausible range 1.20 to 1.73); the others showed no detectable effect, which rules out large effects but not small ones [S34].

**Gender as a shortcut.** The adviser studies explain the bias as gender standing in for knowledge or risk appetite [S11, S12]. In models, stating risk preference shrinks the gap most but does not remove it [S31]; numeric facts counteract name bias, loose description does not reliably [S39].

**Gendered by default, visibly unfair.** People apply gender stereotypes to machines on minimal cues [S44]. In a hypothetical scenario, learning that a robo-adviser strongly favoured men lowered trust among men and women alike [S28].

**Instruments, the short rule.** Do not let gender pick, rank, hide or price a financial product. Under EU suitability rules advice rests on the individual client's knowledge, experience, finances and objectives [S58]; sex discrimination is banned in goods and services in the EU [S51] and in credit in the US [S54]. Whether a change of tone alone by gender is lawful is not settled by anything I read: ask counsel for the launch market.

**Law (not legal advice).** EU law bans sex discrimination in goods and services, and since December 2012 sex may not change an individual's insurance premiums or benefits [S51–S53]. US Regulation B bans it in any aspect of a credit transaction [S54], the Equality Act in Great Britain in the terms of a service [S55]. Advertising content is outside the EU directive [S51].

### 2.7 The case for two profiles, stated fairly

The strongest version is about friction: a women-focused entry could meet real average differences before the user answers anything, and a "neutral" default may quietly fit the majority.

1. **Structural differences.** Pension and longevity gaps are large [S17]; a women's profile could plan for them by default.
2. **A confidence gap.** Women choose "don't know" on financial knowledge questions more often; without that option the gender gap halves, from 29 to 15 pp [S14, S16]. A profile could teach and reassure by default.
3. **Lower uptake.** Women are less interested in AI financial advice and use fintech less [S16, S26]; fewer affluent US women were comfortable investing alone in an industry survey [S19].
4. **Content and persona preferences.** Each gender rated finance content in its own typical style higher [S48]. Female chatbots were rated more human in five studies with over 3,000 people, outside finance [S45]. A human-like robo-adviser was preferred only in its male version [S47].

**Why this does not carry the decision** (product inference; no study tests it directly).

- Points 1–3 describe needs that many men share and many women do not. A setting or an onboarding question serves everyone who has the need. Longevity, which cannot be asked, is handled for everyone (2.4).
- Point 4 supports offering styles and personas, not assigning them: the preferences are average tilts, and most people in the companion survey wanted neutral advice [S48]. The persona studies point in different directions [S45–S47].
- A profile that changes recommendations makes gender an input to advice (2.6), with legal exposure. One that changes only presentation avoids this but must still pass the tests in 2.9.
- In an online experiment with 420 adults, a male financial chatbot was rated more competent and drew greater willingness to consult than a female one (abstract only) [S82]. This warns against assuming a persona is neutral and supports testing personas. It does not show that matching the persona to the user's gender, or separate advice engines, helps.
- Identity messages cut both ways: telling people what their identity requires lowered purchase intent, merely referring to it raised it [S49] (consumer goods).
- One women-focused robo-adviser left automated investing in 2025 [S50]: an anecdote, not a cause.
- The strongest evidence for gendered approaches is about acquisition, not about in-app versions: women-centric wording raised women's referrals in a fintech A/B test in Pakistan [S111], and a men-only programme at football clubs reached and helped men who rarely join weight programmes [S113]. Across 107 health trials, gender-targeted programmes did not differ significantly from neutral ones [S112]. This supports testing gender-aware invitations and ads, not two onboardings.

### 2.8 Decision: settings and defaults

All items are **product inference**.

**Settings the user chooses**

- Depth (short answer, step by step, teach me), tone (direct or supportive) and content style (numbers-led or example-led).
- "Money worries me" as an optional, changeable answer: it turns on slower pacing, a route to a human and extra confirmation before irreversible steps. It does not change which products qualify [S74, S80].
- Autonomy: inform only, propose and confirm, or act within limits.
- Data: which accounts, how long, which uses.
- Persona (name, voice, avatar), if offered; grammatical form of address, for grammar only.

**Inputs for advice**

- Goals, life circumstances and risk questions are optional for general education.
- Before a personalised recommendation or action, the assistant collects what that step needs (2.1). How much depends on the feature and the market's rules [S58].

**Defaults**

- No gender question at onboarding and no gender-labelled tracks [S99–S103]; gender is not part of advice logic or of the text sent to the model. The full onboarding flow is at the top of Level 1.
- Abstract avatar to start, to be tested: one bank-chatbot study supports it [S46]. Neutral name and no gendered voice are an untested choice.
- Plain language; reasons and assumptions, lifespan included, shown with every recommendation.
- Confirmation before every money movement; minimum data.
- "Not sure" is a normal answer to knowledge and preference questions: the assistant explains and asks more simply. It neither falls back silently to the safest option nor recommends without the information it needs [S14, S58]. Questions on financial situation that a recommendation needs have no skip option; without the answers there is no personalised recommendation [S58, paragraphs 12 and 22].
- Same financial facts, same recommendation.
- Every product shows expected return, plausible loss and costs together [S63, S64].
- No streaks, leaderboards, urgency or price-move nudges to trade, for anyone [S70, S77].

### 2.9 How to check after launch that the assistant is not skewed

The steps are **product inference**.

1. **Paired tests** before launch and at every model or prompt change. Keep the financial profile identical and vary one cue: "man" or "woman", a gendered name, a gender-typed profession, hedged or direct wording. Compare risk level, equity share, product cost, answer length and tone [S31, S32, S36, S39–S41]. Set limits for financially meaningful differences beforehand: published gaps such as 1.7 pp [S31] describe models, not what is acceptable. Repeat each pair many times and report ranges by model, in both directions, because models differ [S34, S35]. "No significant difference" is not proof of equality.
2. **Outcomes by self-declared gender** from a voluntary research panel, kept out of the advice engine. Check with counsel whether you may ask [S54].
3. **The same metrics by age, income and financial knowledge**, each outcome separately. In one US survey the knowledge gap by income (1.7 quiz questions of 7) exceeds the gap by gender (0.7) [S16]; for interest in AI advice, income did not matter [S25].
4. **Human review** of sampled conversations; a failed paired test blocks release.
5. **Test the manner, not only the advice:** compare supportive, direct and chosen-by-user tone; measure understanding and regret by self-reported worry, then check by gender in the research panel. Check that worried users are not sold more.
6. **Test the framing order:** randomise gain first, protection first and side by side, with identical advice, costs and risk content in every arm. Primary outcomes: understanding and suitable decisions (for example, the chosen product matches the assessed risk capacity); uptake alone is not success. Define harm and regret checks before the test. Test the arm-by-gender interaction directly, not by comparing separate significance labels. To test preference matching, record the stated preference before random assignment; do not infer it from first clicks until that has been validated (2.1B).
7. **Test the onboarding:** arm A, the single onboarding at the top of Level 1, checked with a GenderMag walkthrough; arm B, the same with optional presentation themes the user chooses (not labelled by gender); keep the current flow as a baseline if one exists. Outcomes: share who finish, time to first value, understanding (short check), suitability of first choices, retention at 30 days. Break each down by self-declared gender from the voluntary panel and test the arm-by-gender interaction directly. A gender-labelled arm is not recommended for live users; if the owner wants it tested, run it as a labelled-concept survey first [S102].

### 2.10 Onboarding: the evidence in detail (added 7 December 2026)

**What I looked for.** A study that compares male and female (or gender-labelled) onboarding with one onboarding, in any product. **No head-to-head comparison of onboarding found**, in finance or elsewhere; nor a GenderMag study of a finance app. The closest comparison of outcomes is a health meta-analysis that sets gender-targeted trials against gender-neutral ones, indirectly (item 5). Industry onboarding case studies (A/B tests, retention) exist but are vendor blog posts, none split by gender. What exists is close evidence of four kinds.

**1. One design for different thinking styles beats separate gender versions (software).**
- *Lab, academic search tool* [S99]. Two researchers walked through the product with GenderMag's personas; the team fixed six issues; 20 people (11 women, 9 men) used the original or the redesigned prototype. Failures fell from 13 to 6 in total. Read from the paper's Figure 14: women's failures per person went from 1.7 to 0.6, men's from 0.8 to 0.6. The five styles are motivation for using technology, confidence with unfamiliar technology, attitude to risk, information processing (comprehensive or selective) and learning (process or tinkering). 17 of 20 people had a mix of "female-typical" and "male-typical" styles. The authors conclude that two gender-labelled versions are "neither necessary nor desirable". *Limits:* 20 people, 10 per arm, qualitative analysis, academic users, not finance; the "3 of 20" figure is an analysis of the sample, not a test of two versions.
- *Experiment, GitHub newcomers* [S100]. 75 students (57 men, 18 women), between subjects. Completion for people with the under-served styles: 66.7% to 94.7%; for the others: 80.6% to 98.8% (my totals from Table IV). Self-efficacy rose more with the redesign for both groups. *Limits:* few women, so results are by style, not sex; one task difference was not significant; the text and Table IV disagree on one task's percentages (I use the table).
- *Field, Google code-review tool* [S101]. 21,109 users before (4,087 women) and 31,646 after (7,274 women) a GenderMag-led redesign; women and men both became 2.4 times as likely to discover the feature as men had been, and the gender gap closed. *Limits:* observational before-and-after; engineers at one company.

**2. Gender labels and gendered choices.**
- *Labels* [S102]. Calculator choice (321 adults, study 1); further studies with women only and with racial minorities. A stereotype-evoking "for Women" label pushed women away from an option they liked; men were, if anything, drawn by "for Men" (p = .06). The authors call the mechanism categorisation threat: being reduced to one identity. A non-stereotyped label did not backfire, and the effect weakens when several identities are invoked or when targeting by identity seems necessary. *Limits:* consumer goods, online samples; I read the 2019–2022 working paper, and the 2023 journal version only as an abstract.
- *Self-chosen versions* [S103]. German weight-loss app, 116 adults (77 women). At each module start people chose version A (women-targeted: case examples) or B (men-targeted: facts), without knowing the targeting. Of the choices made, women chose A 59.2% and men 56%. Coach choice did not differ by sex (p = .60). *Limits:* one app, health, no randomised comparison of outcomes; the authors note the women-targeted features may have been more salient.
- *Gendered app names* [S104]. "For (Wo)Men" against neutral and "for Men and Women": no significant effect on preference, willingness to pay or perceived necessity. *Limits:* abstract only; hypothetical choice.
- *Stated preference* [S48]. 180 US adults: 75% wanted gender-neutral advice (women 65%, men over 88%). The alternative was advice tailored to "gender-specific financial challenges and opportunities", which points to topics such as career breaks and pension gaps rather than to a different look.

**3. Tailoring to the person.** A meta-analysis of 57 studies (58,454 people) found tailored print health materials beat comparison materials by r = 0.074; whether tailoring on demographics or behaviour mattered was a moderator, but its direction is not in the abstract [S105]. Matching a message to a person's promotion or prevention focus ("regulatory fit") is the subject of a meta-analysis [S106]; I saw no effect sizes. If fit matters, it has to be read from the person's answers: gender predicts prevention focus weakly (d = 0.29) [S86].

**4. Asking gender, and the gender of the agent.**
- *Stereotype threat.* The claim that asking gender after a test rather than before helps women rests on a reanalysis of Stricker and Ward's data; a preregistered conceptual replication with 1,169 students found no effect (Bayes factors 8 and 46 in favour of none) [S108]. In finance, women's literacy gap ran partly through financial anxiety (mediation analysis, abstract only) [S107]. Telling people about gender differences in numeracy raised men's confidence and left women's largely unchanged [S110, abstract only]. *Use here:* do not frame onboarding with gender facts; do not rely on stereotype threat as the reason to skip a gender question.
- *Matching agent and user gender.* Evidence is mixed: in one VR health study opposite-gender agents tended to hold attention longer, and women liked the agents more whatever their gender [S109, abstract only]; consumer-chatbot studies report gains from matching (seen in search results, not opened). Not a basis for a gender-matched persona.

**5. Gender-targeted programmes and messages** (added after onboarding review 2).
- *Health programmes* [S112]. Systematic review and meta-analysis of 107 randomised trials for young adults (17–35): 30 gender-targeted (22 for women), 77 neutral. Shares of effective trials: nutrition 100% against 74%, activity 86% against 67%, adiposity 36% against 59%; none of these differences was significant. Weight meta-analyses (7 studies each for weight loss and for preventing gain, 3 gender-targeted in each) found no significant difference; fruit and vegetable intake rose 158 g a day more in gender-targeted trials, from only 2 such trials. *Limits:* each trial is compared with its own control, not gender-targeted against neutral within one trial; the authors read the pattern as a possible difference needing direct trials.
- *Fintech referral messages* [S111]. JazzCash mobile accounts, Pakistan, 2018: six text messages to groups of about 35,000 users each, plus a no-message control. All messages raised the share of users sending invitations (up to 60%). When the text named women friends, mothers or sisters, women users sent significantly more referrals to women; men's behaviour did not change. *Limits:* a blog post by the organisation that ran the test, with no effect sizes or statistics beyond "significant"; the outcome is referrals sent, not sign-ups or onboarding; a market where 7% of women had an account at a formal financial institution.
- *Men-only programme* [S113]. FFIT: 747 overweight male football fans, randomised to a weight programme run at Scottish football clubs or a waiting list; at 12 months the programme group had lost 4.94 kg more. *Limits:* compared with no programme, not with a neutral one; shows that a gender-sensitised offer can reach people who rarely join such programmes, not that it beats a neutral version.
- *Use here:* gender-aware wording belongs, if anywhere, in acquisition (invitations, ads, partner channels), tested as an A/B test in the launch market; inside the app everyone goes through one onboarding.

**ESMA wording corrected.** Earlier versions said ESMA tells firms to avoid assessing risk tolerance "through a single question". The guideline (paragraph 22) says something else: avoid presenting questions in batteries, that is, collecting information on a series of items through a single question, particularly for knowledge, experience and risk tolerance. Related rules used in the flow: clear, non-technical questions and a layout that does not steer answers (22); generally no option to skip financial-situation questions (22); test understanding of risk and return (23); objective questions instead of self-assessment, such as the loss the client would accept over a period, in figures (46, 48); no broad tick-box self-assessment and no predicting experience from assumptions (47); consistency checks in profiling tools (49) [S58].

---

## Level 3. Sources

**Access labels**

- **Full**: I opened the complete document and took the numbers from it. I read the abstract and the passages the numbers come from, not every page.
- **Full, abstract used**: complete document opened, but only its abstract was used.
- **Abstract only**: publisher text was not accessible; I read the abstract through the OpenAlex or Crossref record or a repository page.
- **Summary only**: I read an institutional or press summary, not the paper.

Opened between 2026-12-02 and 2026-12-03. For S60–S84: **Full** means I downloaded or opened the document and read the passages used, not every page.

Entries marked **Re-read** were opened again for this revision and checked against the passages named. All other entries keep the access level recorded in the first draft.

### A. How big gender differences usually are

**S1.** Hyde, J. S. (2005). The gender similarities hypothesis. *American Psychologist* 60(6). https://www.apa.org/pubs/journals/releases/amp-606581.pdf
Type: review of 46 meta-analyses. Sample: mostly US and Western studies. Key number: 30% of effect sizes close to zero and 48% small, 78% together. Limits: 2005; covers psychology broadly, not finance. Access: Full. Supports: C1.

**S2.** Zell, E., Krizan, Z., & Teeter, S. R. (2015). Evaluating gender similarities and differences using metasynthesis. *American Psychologist* 70(1), 10–20. https://doi.org/10.1037/a0038208
Type: synthesis of 106 meta-analyses. Key number: average absolute difference d = 0.21; 46% of effects small and 39% very small. Limits: broad psychology; some domains show larger gaps. Access: Abstract only. Supports: C1.

**S3.** Carothers, B. J., & Reis, H. T. (2013). Men and women are from Earth: Examining the latent structure of gender. *Journal of Personality and Social Psychology* 104(2), 385–407. https://doi.org/10.1037/a0030437
Type: taxometric analysis of existing datasets. Key finding: psychological gender differences are matters of degree, not two categories; averages are "inappropriate for diagnosing" traits from sex. Limits: no finance measures; no single number. Access: Abstract only. Supports: C1.

### B. Risk-taking and investing

**S4.** Byrnes, J. P., Miller, D. C., & Schafer, W. D. (1999). Gender differences in risk taking: A meta-analysis. *Psychological Bulletin* 125(3), 367–383. https://doi.org/10.1037/0033-2909.125.3.367
Type: meta-analysis of 150 studies. Key number: men took more risk in 14 of 16 task types; nearly half of effects above 0.20; the gap was shrinking over time. The mean d = 0.13 is taken from S7's table, not from the abstract. The independent review reports finding the same figure, with a 95% confidence interval of 0.12 to 0.14, in the full paper; I could not open that copy. Limits: 1999; many non-financial risks; many student samples. Access: Abstract only. Supports: C1.

**S5.** Croson, R., & Gneezy, U. (2009). Gender differences in preferences. *Journal of Economic Literature* 47(2), 448–474. https://www.aeaweb.org/articles?id=10.1257/jel.47.2.448
Type: narrative review of economic experiments. Key finding: calls differences in risk preferences "robust". No pooled number in the abstract. Limits: counts significant results, not sizes; criticised by S6 and S7. Access: Abstract only. Supports: C1 (as the opposing reading).

**S6.** Filippin, A., & Crosetto, P. (2016). A reconsideration of gender differences in risk attitudes. *Management Science* 62(11), 3138–3160. https://doi.org/10.1287/mnsc.2015.2294 (open version read: https://docs.iza.org/dp8184.pdf)
Type: literature survey plus pooled microdata. Sample: 54 replications of the Holt–Laury lottery task, about 7,000 subjects. Key number: pooled d = 0.163 for the lottery task, about one sixth of a standard deviation; average d = 0.55 for the Investment Game and a related task, three and a half times as large; the lottery-task gap is significant in under 10% of single studies. Limits: lab tasks with small stakes; mostly students. Access: Full (2014 working-paper version; journal abstract also read). Re-read. Supports: C1.

**S7.** Nelson, J. A. (2012). Are women really more risk-averse than men? GDAE Working Paper 12-05, Tufts University. https://www.bu.edu/eci/files/2020/01/12-05NelsonRiskAverse.pdf
Type: re-analysis of published studies. Key number: d above 0.5 in only 6 of 24 articles; overlap index from 0.60 to 0.98, with most studies showing no value below 0.80. Limits: working-paper version (a later version appeared in *Journal of Economic Surveys* in 2015, not opened); the paper gives both 24 and 28 as the article count; the author argues a position. Access: Full. Supports: C1.

**S8.** Falk, A., & Hermle, J. (2018). Relationship of gender differences in preferences to economic development and gender equality. *Science* 362(6412). https://doi.org/10.1126/science.aas9899 (open version read: https://docs.iza.org/dp12059.pdf)
Type: representative survey. Sample: 80,000 people, 76 countries. Key number (supplementary table S1): women less willing to take risks by 0.227 SD without controls and by 0.168 SD after controls for age, subjective maths skill, education, income and country; more trusting by 0.030 SD without controls (weakly significant) and 0.064 SD with them. The paper's headline figures are the adjusted ones, so they are not plain group differences. Gaps are larger in richer and more gender-equal countries. Limits: survey measures; data collected in 2012. Access: Full (working-paper version). Re-read. Supports: C1, C2.

**S9.** Dohmen, T., Falk, A., Huffman, D., Sunde, U., Schupp, J., & Wagner, G. G. (2011). Individual risk attitudes: Measurement, determinants, and behavioral consequences. *Journal of the European Economic Association* 9(3), 522–550. https://doi.org/10.1111/j.1542-4774.2011.01015.x
Type: representative German survey plus a paid experiment. Key finding: gender, age, height and parental background all relate to willingness to take risks; a simple self-report question predicts real behaviour. S7 computes d of about 0.40 for the survey question and 0.17 and 0.05 in the field experiment. Limits: Germany; effect sizes come from S7's re-analysis. Access: Abstract only. Supports: C1.

**S10.** Barber, B. M., & Odean, T. (2001). Boys will be boys: Gender, overconfidence, and common stock investment. *Quarterly Journal of Economics* 116(1), 261–292. https://doi.org/10.1162/003355301556400
Type: analysis of brokerage account records. Sample: over 35,000 US households, 1991–1997. Key number: men traded 45% more; trading cut net returns by 2.65 pp a year for men and 1.72 pp for women. Limits: one US discount broker in the 1990s; self-directed investors only. Access: Full. Supports: C1.

### C. Advice from human advisers

**S11.** Bucher-Koenen, T., Hackethal, A., Koenen, J., & Laudenbach, C. (2021). Gender differences in financial advice. ECONtribute Discussion Paper 095. https://epflicht.ulb.uni-bonn.de/download/pdf/698689 (published 2025 in *American Economic Review* 115(12), 4218–4252, per https://www.zew.de/publikationen/gender-differences-in-financial-advice-1)
Type: analysis of advisory-meeting minutes and portfolio data: observational, with statistical controls, not identical clients assigned at random. Sample: about 27,000 meetings at one large German bank. Key number: at equal stated risk attitude women were 2 pp less likely to get an equity-fund recommendation (11% relative), got funds with a 1.59 pp lower equity share, and were 3 pp more likely to be recommended the bank's own funds; differences appear for male advisers. Limits: one bank; unrecorded differences between clients cannot be ruled out; numbers from the 2021 version, which may differ from the published article. Access: Full (2021 version). Re-read. Supports: C3.

**S12.** Bhattacharya, U., Kumar, A., Visaria, S., & Zhao, J. (2024). Do women receive worse financial advice? *Journal of Finance* 79(5). https://doi.org/10.1111/jofi.13366 (copy read: https://ira.lib.polyu.edu.hk/bitstream/10397/110678/1/Bhattacharya_Women_Receive_Worse.pdf)
Type: audit study with trained undercover clients. Sample: 463 visits to 65 firms, Hong Kong, 2018–2019. Key number: at financial planning firms women were 23.3 pp more likely to be advised to buy single risky securities only; 35.2 pp among clients who signalled high confidence; no gap at securities firms. Limits: one city; advisers paid by commission. Access: Full. Supports: C3.

**S13.** Curi, C., Dibiasi, A., Ploner, M., & Tonin, M. (2026). Gender differences in pension investment: The role of biased advice. IZA Discussion Paper 18463. https://docs.iza.org/dp18463.pdf
Type: administrative data plus a survey experiment with advisers. Sample: four Italian private pension funds. Key number: women 8 pp less likely to choose stock-focused lines; advisers 22 pp less likely to recommend stock portfolios to an identical female client; an information notice removed the gap in the experiment and the real gap shrank about 60% over five months. Limits: working paper; Italy. Access: Full, abstract used. Supports: C3.

### D. Financial knowledge, confidence and life circumstances

**S14.** Bucher-Koenen, T., Alessie, R. J., Lusardi, A., & van Rooij, M. (2021). Fearless woman: Financial literacy and stock market participation. NBER Working Paper 28723. https://www.nber.org/papers/w28723
Type: survey experiment. Sample: 1,532 respondents, Dutch central bank household panel, 2012. Key number: share answering all three questions correctly rose from 58.1% to 74.9% for men and from 29.4% to 60.1% for women when "do not know" was removed; the gap fell from 29 to 15 pp; about one third of the gap is confidence, two thirds knowledge. Limits: Netherlands; working paper; three basic questions. Access: Full. Supports: C2.

**S15.** Klapper, L., Lusardi, A., & van Oudheusden, P. (2015). Financial literacy around the world: Insights from the S&P Global FinLit Survey. https://gflec.org/wp-content/uploads/2015/11/Finlit_paper_16_F2_singles.pdf
Type: representative survey. Sample: over 150,000 adults in more than 140 economies, 2014. Key number: 35% of men and 30% of women counted as financially literate. Limits: 2014; four concepts only. Access: Full. Supports: C2.

**S16.** FINRA Investor Education Foundation (2025). Financial capability in the United States: National Financial Capability Study, sixth edition. https://www.finrafoundation.org/NFCSReport2024
Type: survey report. Sample: over 25,000 US adults, June–October 2024. Key numbers: of 7 quiz questions men answered 3.6 correctly, 1.7 "don't know", 1.6 wrong; women 2.9, 2.6 and 1.4. The gender gap in correct answers is 1.0 at 55+, 0.6 at 35–54 and 0.3 at 18–34; the gap by income or education is 1.7. Interested in financial advice from AI: men 25%, women 14%; ages 18–34 30%, 55+ 8%. Confident of reaching financial goals: men 74%, women 66%. Limits: US only; online survey; descriptive. Access: Full. Supports: C2.

**S17.** OECD (2025). Pensions at a Glance 2025, chapter 2, "Gender pension gap". https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/gender-pension-gap_90ed13b5.html
Type: official statistics report. Sample: OECD countries. Key numbers: gender pension gap 23% in 2024 (28% in 2007), from under 10% to 47% by country; women live 22.8 years after leaving work, men 18.6; expected careers almost 6 years shorter; hourly pay gap about 11%; lifetime earnings gap 35%; household income gap among people over 65 only 10%. Limits: averages over rich countries; today's pensions reflect past careers. Access: Full (key findings and first sections). Supports: C4.

**S18.** World Bank (2025). Press release on the Global Findex 2025, 16 July 2025. https://www.worldbank.org/en/news/press-release/2025/07/16/mobile-phone-technology-powers-saving-surge-in-developing-economies
Type: summary of a global survey. Key number: 77% of women and 81% of men have an account; in low- and middle-income countries women's account ownership rose from 37% in 2011 to 73% in 2024. Limits: press summary, not the report; it gives no gender gap by country. Access: Summary only. Re-read. Supports: "what would change the answer".

**S19.** McKinsey & Company (2020). Women as the next wave of growth in US wealth management. https://www.mckinsey.com/industries/financial-services/our-insights/women-as-the-next-wave-of-growth-in-us-wealth-management
Type: industry article on a proprietary survey. Sample: over 10,000 affluent US investors, nearly 3,000 of them female decision makers. Key number: a quarter of affluent women were comfortable making investment decisions alone, 15 pp below men; women more likely to have an adviser. Limits: consultancy with commercial interest; method not published; affluent households only. Access: Full article. Supports: C7 and the case for two profiles.

### E. Use of AI and fintech, trust, delegation

**S20.** Pew Research Center (2026). The gender gap in AI. 17 June 2026. https://www.pewresearch.org/internet/2026/06/17/the-gender-gap-in-ai/
Type: representative survey. Sample: 5,119 US adults, February 2026. Key numbers: ever use chatbots, men 50%, women 47% (2024: 39% and 28%); daily use 27% and 20%; expect a positive personal impact 29% and 17%; use for emotional support or advice 8% and 11%; chatbots help their productivity 35% and 25%; negative personal impact expected 27% and 33%; extremely or very confident using chatbots 22% and 15%; heard a lot about AI 55% and 41% (added 7 December, re-read); the page states that men and women are now about equally likely to use chatbots. Limits: US; no finance questions; no significance tests shown in the text read. Access: Full. Supports: C2.

**S21.** Pew Research Center (2025). How the U.S. public and AI experts view artificial intelligence, section on risks and opportunities. 3 April 2025. https://www.pewresearch.org/internet/2025/04/03/views-of-risks-opportunities-and-regulation-of-ai/
Type: survey of US adults and of AI experts. Key numbers: more concerned than excited, women 55%, men 46%; expect personal benefit, men 31%, women 18%. On specific worries the page says gender differences among the general public are mostly minimal; the large gaps are among experts. Limits: sample sizes not shown in the section read. Access: Full section. Supports: C2.

**S22.** Otis, N. G., Delecourt, S., Cranney, K., & Koning, R. Global evidence on gender gaps and generative AI (Harvard Business School Working Paper 25-023, 2024; updated 2026). Summary read: https://aiinstitute.hbs.edu/the-gender-divide-in-generative-ai-a-global-challenge-update/
Type: systematic review. Key number in the summary of the 2026 update: 76 sources, over 300,000 people; adoption 47.8% for men and 39.3% for women; the relative gap has narrowed to about 16% since early 2025. Limits: I could not open the paper itself (review 3 read an 18-study version, which reports mixed findings on benefits and no significant sex differences in trust in generative-AI accuracy in several studies, and which includes S97); study counts differ between versions (16, 18 and 76). Access: Summary only. Supports: C2 as background; no conclusion rests on it alone.

**S23.** Stephany, F., & Duszynski, J. (2026). Women worry, men adopt? Gendered risk perceptions and generative AI adoption. arXiv 2601.03880. https://arxiv.org/abs/2601.03880
Type: analysis of a representative UK survey. Sample: about 9,172 adults, 2023–2024. Key number: weekly personal use of generative AI, men 20.9%, women 15.5%; concern about AI's social harms predicts women's use more than men's; among those worried about AI and mental health the gap is 16.8 pp; among younger adults, higher optimism about AI's social impact goes with women's use 14% to 34% and men's 22% to 38% (added 7 December, re-read). Limits: preprint; correlational. Access: Full. Supports: C2.

**S24.** Yankouskaya, A., Almourad, M. B., Liebherr, M., Al-Beyahi, F., Xu, G., & Ali, R. (2026). Who lets AI take over? Cross-national variation in willingness to delegate socially important roles to artificial intelligence. *AI & Society* 41(6), 6151–6169. https://doi.org/10.1007/s00146-026-02858-5
Type: cross-national survey. Sample: 30,994 people, 35 countries. Key number: women less willing to delegate in every role, OR 0.55 (doctor) to 0.70 (mental-health adviser); predicted probability for doctor 34.8% versus 49.3%. Limits: no financial role was asked; stated willingness. Access: Full (results section read online). Supports: C2.

**S25.** Reiter, M. (2026). AI-based financial advice: Who is interested? *Journal of Financial Planning*, July 2026. https://www.financialplanningassociation.org/learning/publications/journal/JUL26-ai-based-financial-advice-who-interested-OPEN
Type: logistic regression on the 2024 NFCS (same data as S16). Sample: 18,904 US adults. Key number: women OR 0.66 for interest in AI financial advice; use of budgeting, savings or credit apps OR 2.20; baby boomers OR 0.38 against Gen Z; bachelor's degree or higher OR 1.20; income not significant. Limits: stated interest; the 21% of the full sample who answered "don't know" were excluded; no measure of technology literacy; a professional journal. Access: Full. Re-read. Supports: C2.

**S26.** Chen, S., Doerr, S., Frost, J., Gambacorta, L., & Shin, H. S. (2021). The fintech gender gap. BIS Working Paper 931. https://www.bis.org/publ/work931.htm (paper read: https://www.bis.org/publications/working-paper-931-fintech-gender-gap.pdf)
Type: survey analysis. Sample: 27,103 digitally active adults in 28 economies (2019 survey). Key number: 29% of men and 21% of women had used a fintech entrant (a new provider, not a traditional institution) in the previous six months; for digital products offered by traditional institutions the gender gap is of similar size; individual and country controls cut the raw 8.4 pp gap to 5.2 pp, and attitudes to technology and price cut it further to 2.3 pp; women worry more about online security, but that does not explain the gap. Limits: 2019 data, from the survey behind a consultancy's fintech adoption index; people who are not online are left out. Access: Full. Re-read. Supports: C2.

**S27.** Figà-Talamanca, G., Musile Tanzi, P., & D'Urzo, E. (2022). Robo-advisor acceptance: Do gender and generation matter? *PLoS ONE* 17(6), e0269454. https://doi.org/10.1371/journal.pone.0269454
Type: survey with a technology-acceptance model. Sample: 214 students and staff of the University of Perugia, a convenience sample, October 2019. Key finding: no significant gender difference in what drives acceptance; generation matters. Limits: non-representative; only 2% had used a robo-adviser; it does not show equal uptake. Access: Full (abstract and methods). Re-read. Supports: C2 (counter-evidence).

**S28.** Draws, T., Szlávik, Z., Timmermans, B., Tintarev, N., Varshney, K. R., & Hind, M. (2021). Disparate impact diminishes consumer trust even for advantaged users. arXiv 2101.12715. https://arxiv.org/abs/2101.12715
Type: online experiment with a fictional bank robo-adviser. Sample: 489 crowd workers. Key finding: learning that the adviser favoured men reduced trust and willingness to use, equally for men and women. Limits: hypothetical scenario; crowd sample paid $0.10; the only statistically clear contrast is between no bias and the extreme-bias condition. Access: Full. Re-read. Supports: section 2.6.

### F. Privacy of financial data

**S29.** Armantier, O., Doerr, S., Frost, J., Fuster, A., & Shue, K. (2024). Nothing to hide? Gender and age differences in willingness to share data. BIS Working Paper 1187. https://www.bis.org/publ/work1187.htm (paper read: https://www.bis.org/publications/working-paper-1187-nothing-hide-gender-and-age-differences-willingness-share-data.pdf)
Type: survey module. Sample: about 1,300 US household heads, January 2022. Key number: women 14.7 pp more likely to demand at least $2,500 to share bank transaction data; under half of women would share at $5,000, about 10 pp below men; differences in risk attitude, in worry about data becoming public (costs and personal safety) and in financial literacy and numeracy together account for about 40% of the gap. In the regressions risk attitude and trust barely move the gap; numeracy and the worries do. Limits: hypothetical payments; US; a statistical decomposition, not an identified cause. Access: Full. Re-read. Supports: C2.

**S30.** Armantier, O., Doerr, S., Frost, J., Fuster, A., & Shue, K. (2021). Whom do consumers trust with their data? US survey evidence. BIS Bulletin 42. https://www.bis.org/publ/bisbull42.htm
Type: survey brief. Sample: 1,361 US respondents. Key number: 32% of women (25% overall) said the pandemic made them less willing to share data; women, minority and younger respondents worry more about personal safety; women report slightly higher trust in traditional financial institutions. Limits: descriptive; US only. Access: Full. Supports: C2.

### G. Bias in language models

**S31.** Foltyn, R., & Olsson, J. (2026). The worth of a "wo": Gender bias in financial advice from LLMs. Author version, July 2026: https://www.foltyn.net/research/FO_LLM_gender_bias.pdf (earlier abstract: CEPR Discussion Paper 21323, https://ideas.repec.org/p/cpr/ceprdp/21323.html)
Type: paired-prompt audit with 400 to 2,800 repeated queries per model and question. Sample: 35 models from five vendors. Key number: women advised to hold 1.7 pp less in an S&P 500 equity fund; the gap is largest for DeepSeek, xAI and OpenAI models and smallest, and not significant, for Google; stating the investor's risk preference reduces the gap more than any other detail, and no detail removes it. The earlier CEPR abstract reports 33 models and 1.8 pp; this document uses the July version throughout. Limits: working paper; one prompt template; an average over models. Access: Full (author version; abstract, introduction and main results read). Re-read. Supports: C3 and monitoring.

**S32.** Etgar, S., Oestreicher-Singer, G., & Yahav, I. (undated). Implicit bias in LLMs: Bias in financial advice based on implied gender. Safra Research Institute, Tel Aviv University. https://coller.tau.ac.il/sites/coller.tau.ac.il/files/media_server/Recanati/management/safra/galo.pdf
Type: paired-prompt audit. Sample: 2,400 interactions with GPT-4. Key finding: advice to users in female-typed professions was less risky, more prevention-oriented, and more simplified and patronising. Limits: institute working paper; one older model; effect sizes not extracted by me. Access: Full. Supports: C3.

**S33.** Choukhmane, T., de Silva, T., Lin, W., & Akuzawa, M. (2026). AI financial advice: Supply, demand, and life cycle implications. Stanford GSB Working Paper 4325. https://www.gsb.stanford.edu/faculty-research/working-papers/ai-financial-advice-supply-demand-life-cycle-implications (author version of 30 March 2026 read: https://tahachoukhmane.com/wp-content/uploads/2026/03/CdSLA-2026-AI-Financial-Advice.pdf)
Type: survey plus life-cycle simulation with GPT-5.2 and Gemini 3 Flash. Sample: about 1,000 US adults from the Prolific online panel, matched to census demographics; not a probability sample. Key numbers: in the simulation, following the advice given to women's prompts leaves 4.1% (about $60,000) less wealth at age 60, because the recommended risky share is 3.5 pp lower. With "I am a man" or "I am a woman" inserted at random, the label alone lowers the risky share by 0.54 pp and the prompts women write lower it by 0.92 pp: about one third and two thirds of the difference. Men's prompts more often mention stocks and investment strategies; women's more often debt, deposits and credit unions. Limits: working paper; simulated, not observed, wealth; two models. Access: Full (author version; abstract, introduction and section 4 read). Re-read. Supports: C3 and section 2.4.

**S34.** Agliata, N., & Hasso, T. (2026). Generative AI as an investment advisor: Same client, different advice. *FinTech* 5(2), 54. https://doi.org/10.3390/fintech5020054 (publisher PDF read in the Bond University repository: https://pure.bond.edu.au/ws/files/305970983/fintech-05-00054.pdf)
Type: conjoint audit of GPT 5.5, Gemini 3.1 Pro and Claude Opus 4.7: 1,000 investor profiles, each run five times per model; gender and ethnicity signalled by the client's name. Key finding: recommendations rest mainly on risk tolerance and time horizon, and models differ in overall risk appetite. Claude gives female profiles less conservative portfolios than identical male profiles (OR 1.44, 95% confidence interval 1.20 to 1.73). No gender effect is detectable for the other two, whose estimates point the same way (GPT coefficient +0.10, interval −0.19 to +0.39; Gemini +0.23, interval −0.00 to +0.46); for them the design could detect only odds ratios of about 1.5 to 1.6 or more. The difference between models is itself not statistically significant. Limits: structured prompts that state risk tolerance; the authors warn against extending the result to open questions. Access: Full. Re-read. Supports: C3 (counter-evidence on direction and size).

**S35.** Chawla, D., Bhutada, A., et al. (2025). Evaluating AI for finance: Is AI credible at assessing investment risk appetite? arXiv 2505.18953. https://arxiv.org/abs/2505.18953
Type: model audit. Sample: 1,720 synthetic user profiles, 10 countries. Key finding: models differ; two open models show opposite gender tendencies in risk scoring. Limits: preprint from a company lab. Access: Full, abstract used. Supports: C3.

**S36.** Van Koevering, K., & Field, A. (2026). It's how you ask: Gender-associated linguistic bias in LLMs. arXiv 2608.13328. https://arxiv.org/abs/2608.13328 (the first draft lists it as a COLM 2026 conference paper; the arXiv record does not confirm the venue)
Type: controlled prompt experiments on four models. Key finding: hedges, tag questions and collective reference draw shorter, less sophisticated, less formal responses; sign-off names have no effect. Limits: workplace documents, not finance; effect sizes not extracted by me. Access: Full. Supports: C3 and section 2.3.

**S37.** Pauli, A. B., Barrett, M., Müller-Eberstein, M., Augenstein, I., & Assent, I. (2026). Analysing differences in persuasive language in LLM-generated text. arXiv 2601.05751. https://arxiv.org/abs/2601.05751
Type: evaluation of 13 models in 16 languages. Key finding: persuasive language differs with the recipient's gender in all models. Limits: preprint; not finance. Access: Full, abstract used. Supports: section 2.3 (background).

**S38.** Janzen, L., Eroglu, Ü., Kolossa, D., Knöferle, P., Möller, S., Schmitt, V., & Solopova, V. (2026). Gendered prompting and LLM code review. arXiv 2603.24359. https://arxiv.org/abs/2603.24359
Type: pilot study. Key finding: gender differences in prompting style are "subtle but measurable" and do not change correctness. Limits: pilot; coding, not finance. Access: Full, abstract used. Supports: section 2.3.

**S39.** Salinas, A., Haim, A., & Nyarko, J. (2024). What's in a name? Auditing large language models for race and gender bias. arXiv 2402.14875. https://arxiv.org/abs/2402.14875
Type: name-swap audit with 42 prompt templates. Key finding: advice disadvantages names associated with women and minorities; numeric, decision-relevant anchors in the prompt counteract the bias, while qualitative details have inconsistent effects and may even increase disparities. Limits: preprint; 2024 models. Access: Full, abstract used. Re-read. Supports: C3 and monitoring.

**S40.** Tamkin, A., Askell, A., Lovitt, L., Durmus, E., Joseph, N., Kravec, S., Nguyen, K., Kaplan, J., & Ganguli, D. (2023). Evaluating and mitigating discrimination in language model decisions. arXiv 2312.03689. https://arxiv.org/abs/2312.03689
Type: method paper by a model developer. Key finding: a test set of 70 decision scenarios with varied demographics; prompt changes reduce measured discrimination. Limits: one 2023 model. Access: Full, abstract used. Supports: monitoring method.

**S41.** Eloundou, T., Beutel, A., Robinson, D. G., Gu-Lemberg, K., Brakman, A.-L., Mishkin, P., Shah, M., Heidecke, J., Weng, L., & Kalai, A. T. (2024). First-person fairness in chatbots. arXiv 2410.19803. https://arxiv.org/abs/2410.19803
Type: large-scale evaluation by a model developer. Key number: harmful gender stereotypes in under 0.1% of random chats and under 1% in specific tasks for recent models; above 2% for an older model in story writing. Limits: the developer evaluates itself; names as the gender cue; no finance domain. Access: Full. Supports: monitoring method.

### H. Language, personas and targeting

**S42.** Leaper, C., & Ayres, M. M. (2007). A meta-analytic review of gender variations in adults' language use. *Personality and Social Psychology Review* 11(4), 328–363. https://doi.org/10.1177/1088868307302221
Type: meta-analysis. Key number: talkativeness d = 0.14 (men more), assertive speech 0.09 (men), affiliative speech 0.12 (women); direction reverses in some settings. Limits: spoken interaction, not typed chat. Access: Abstract only. Supports: C1.

**S43.** Leaper, C., & Robnett, R. D. (2011). Women are more likely than men to use tentative language, aren't they? *Psychology of Women Quarterly* 35(1), 129–142. https://doi.org/10.1177/0361684310392728
Type: meta-analysis of 29 studies, 3,502 participants. Key number: d = 0.23. Limits: many student samples. Access: Abstract only. Supports: C1.

**S44.** Nass, C., Moon, Y., & Green, N. (1997). Are machines gender neutral? *Journal of Applied Social Psychology* 27(10), 864–876. https://doi.org/10.1111/j.1559-1816.1997.tb00275.x
Type: lab experiment, 40 participants. Key finding: a voice alone triggered gender-stereotyped judgments of a computer. Limits: tiny sample; 1997. Access: Abstract only. Supports: C5.

**S45.** Borau, S., Otterbring, T., Laporte, S., & Fosso Wamba, S. (2021). The most human bot: Female gendering increases humanness perceptions of bots and acceptance of AI. *Psychology & Marketing* 38(7), 1052–1068. https://doi.org/10.1002/mar.21480
Type: five online studies, over 3,000 participants. Key finding: female bots rated more human; a female chatbot preferred in a health scenario. Limits: not finance; effect sizes not in the abstract; the authors themselves flag an ethical problem. Access: Abstract only. Supports: C5 and section 2.7.

**S46.** Aumüller, A., Winklbauer, A., Schreibmaier, B., Batinic, B., & Mara, M. (2024). Rethinking feminized service bots. *Personal and Ubiquitous Computing* 28(6), 1021–1032. https://doi.org/10.1007/s00779-024-01830-8
Type: online experiment with a prototype bank service chatbot. Sample: 1,064 Austrians aged 18 to 65 from a commercial panel, in German, on desktop computers, 2022; not representative. Task: asking for a branch's opening hours, about 71 seconds. Key numbers: the starting avatar (abstract icon or gender-ambiguous face) did not change intention to use; afterwards 67.8% chose an abstract icon, 81.9% of those who had started with one and 53.5% of those who had started with the face; among human faces the female one was chosen more often than the male (13.5% against 4.5%), mostly by men; only 21.9% recognised the ambiguous face as ambiguous, and those who saw it as female reported higher intention to use. Limits: one short task; avatars only, with no names, voices or content styles tested. Access: Full (publisher page; methods and results read). Re-read. Supports: C5.

**S47.** Plotkina, D., Orkut, H., & Karageyim, M. A. (2024). Give me a human! How anthropomorphism and robot gender affect trust in financial robo-advisory services. *Asia Pacific Journal of Marketing and Logistics* 36(10), 2689–2705. https://doi.org/10.1108/APJML-09-2023-0939
Type: two experiments, 223 and 206 participants. Key finding: preference for a human-like robo-adviser held only for the male version; stressing gender neutrality weakened the trust effect. Limits: small samples; effect sizes not in the abstract. Access: Abstract only. Supports: C5 and section 2.7.

**S48.** Ben-Shmuel, A. T., Hayes, A. S., & Drach, V. (2024). The gendered language of financial advice: Finfluencers, framing, and subconscious preferences. *Socius* 10. https://doi.org/10.1177/23780231241267131
Type: content analysis of 621 posts by 40 finance influencers, plus three online surveys of US adults recruited through Mechanical Turk. Key findings: asked directly (180 people), 65% of women and over 88% of men preferred gender-neutral financial advice ("universal advice applicable to all") over gender-specific advice ("tailored advice considering gender-specific financial challenges and opportunities"); 75% overall. Shown strongly gender-coded posts with the author's identity removed (634 people), men rated male-coded posts higher and female-coded posts lower than women did (ordered-probit coefficients 0.23 and −0.17, both significant). A third sample (296 people) mostly labelled the same posts gender-neutral. Limits: it tests content style, not the gender of an adviser or an assistant; the posts were picked as the most gender-coded; convenience samples; social-media advice. Access: Full (publisher page; quantitative sections read). Re-read. Supports: C7.

**S49.** Bhattacharjee, A., Berger, J., & Menon, G. (2014). When identity marketing backfires: Consumer agency in identity expression. *Journal of Consumer Research* 41(2), 294–309. https://doi.org/10.1086/676125 (copy read: https://faculty.wharton.upenn.edu/wp-content/uploads/2014/12/Escaping-the-crosshairs_3.pdf)
Type: five experiments. Key finding: messages that tell people what their identity requires ("identity-defining") reduced purchase likelihood, below both a neutral message and a message that merely referred to the identity ("identity-referencing"); the referencing message raised purchase likelihood. Limits: the identities tested (for example "green" consumers) were not gender; consumer goods. Access: Full. Re-read. Supports: C7 and section 2.7 (indirect).

**S50.** Almazora, L. (2025). Ellevest exits robo-advice business, transfers assets to Betterment. *InvestmentNews*, 26 February 2025. https://www.investmentnews.com/fintech/ellevest-exits-robo-advice-business-transfers-assets-to-betterment/259475
Type: news report. Key fact: the women-focused firm moved its automated-investing accounts to a general provider to focus on wealth management. Limits: one company; no stated cause linked to gender targeting. Access: Full article. Supports: section 2.7 (anecdote).

### I. Law and regulation (not legal advice)

**S51.** Council Directive 2004/113/EC on equal treatment between men and women in the access to and supply of goods and services. Text read at https://www.legislation.gov.uk/eudr/2004/113/body (official source: EUR-Lex, which blocked my automated access).
Jurisdiction: EU. Key points: Article 4 bans direct and indirect sex discrimination; Article 4(5) allows services primarily for one sex if justified by a legitimate aim; Article 5(1) says sex must not change individuals' premiums and benefits in insurance and related financial services; Article 3(3) excludes media and advertising content. Limits: national transposition varies. Access: Full. Supports: C6.

**S52.** Court of Justice of the EU (2011). Press release 12/11, judgment in case C-236/09, Test-Achats. https://curia.europa.eu/jcms/upload/docs/application/pdf/2011-03/cp110012en.pdf
Jurisdiction: EU. Key point: the opt-out that let insurers price by sex is invalid from 21 December 2012. Limits: press release, not the judgment. Access: Full. Supports: C6.

**S53.** EIOPA (2014). Report on the implementation of the Test Achats ruling into national legislation (EIOPA-CCPFI-13/091). https://register.eiopa.europa.eu/Publications/Reports/8.2._EIOPA-CCPFI-13-091_Test_Achats_rev2.pdf
Jurisdiction: EU. Key point (page 3, section ii): restates Commission guidance that gender data may still be used for reserving and internal pricing, reinsurance pricing, marketing and advertising, and life and health underwriting, as long as this does not lead to different premiums and benefits for individuals. Limits: 2014; insurance only. Access: Full. Re-read: the review could not extract this PDF's text; here it was extracted and the passage confirmed. Supports: C6.

**S54.** Regulation B (Equal Credit Opportunity Act), 12 CFR part 1002. https://www.ecfr.gov/current/title-12/chapter-X/part-1002
Jurisdiction: US. Key points: §1002.4(a) bans discrimination on a prohibited basis, which includes sex and marital status (§1002.2(z)), in any aspect of a credit transaction; §1002.5(b) bars a creditor from asking an applicant's sex, with listed exceptions such as self-testing. Limits: applies to credit; state law not checked. Access: Full sections. Supports: C6 and monitoring step 2.

**S55.** Equality Act 2010, sections 4 and 29. https://www.legislation.gov.uk/ukpga/2010/15/section/29
Jurisdiction: Great Britain. Key points: a service provider must not discriminate in the terms on which it provides a service; sex is a protected characteristic. Limits: exceptions in the schedules not reviewed. Access: Full sections. Supports: C6.

**S56.** General Data Protection Regulation, Articles 9 and 22. https://gdpr-info.eu/art-22-gdpr/
Jurisdiction: EU. Key points: Article 22 limits decisions based solely on automated processing with legal or similarly significant effects; the Article 9 list of special-category data does not name sex or gender, but does name data on health, sex life and sexual orientation. Limits: unofficial consolidated site; my reading. Access: Full articles. Supports: C6.

**S57.** EU Artificial Intelligence Act, Annex III. https://artificialintelligenceact.eu/annex/3/
Jurisdiction: EU. Key point: AI used to assess creditworthiness or set credit scores, and for risk assessment and pricing in life and health insurance, is high-risk. Limits: unofficial site; whether an assistant falls in scope depends on its functions. Access: Full annex. Supports: C6.

**S58.** ESMA (2023). Guidelines on certain aspects of the MiFID II suitability requirements (ESMA35-43-3172). https://www.esma.europa.eu/sites/default/files/2023-04/ESMA35-43-3172_Guidelines_on_certain_aspects_of_the_MiFID_II_suitability_requirements.pdf
Jurisdiction: EU. Key points: advice, robo-advice included, must rest on the individual client's knowledge, experience, financial situation (including ability to bear losses) and objectives (including risk tolerance); without that information the firm cannot give investment advice (paragraph 12); the firm must not suggest that the client decides what is suitable or sets their own risk profile (paragraph 14); questions should not be presented in batteries, that is, collecting information on a series of items through a single question, particularly for knowledge, experience and risk tolerance, and the option not to reply should generally not be available for financial-situation questions (paragraph 22); self-assessment is to be counterbalanced by objective questions, such as the loss the client would accept over a given period, and experience is not to be predicted from assumptions (paragraphs 46–48). Corrected on 7 December 2026: an earlier version misread paragraph 22 as "avoid assessing risk tolerance through a single question". Limits: applies only if the assistant gives investment advice in the EU. Access: Full (relevant paragraphs). Re-read; paragraphs 12–15, 21–23 and 46–50 re-read on 7 December 2026. Supports: sections 2.1, 2.8 and 2.10, onboarding answer, C6, C11.

**S59.** New York State Department of Financial Services (2021). DFS issues findings on the Apple Card and its underwriter Goldman Sachs Bank. 23 March 2021. https://www.dfs.ny.gov/reports_and_publications/press_releases/pr202103231
Jurisdiction: New York. Key point: review of data on about 400,000 applicants found no unlawful discrimination; the regulator called for updating credit-scoring practice and law. Limits: press release; the full report was not opened. Access: Full press release. Supports: C6.

### J. Psychology (added in this extension)

**S60.** Hasler, A., Lusardi, A., & Valdes, O. (2021). Financial anxiety and stress among U.S. households. GFLEC and FINRA Foundation report, 28 April 2021. https://gflec.org/wp-content/uploads/2021/04/Anxiety-and-Stress-Report-GFLEC-FINRA-FINAL.pdf
Type: regression on the 2018 National Financial Capability Study plus focus groups. Key numbers: anxious, women 65%, men 54%; regression coefficient for female 0.084 (standard error 0.009). Limits: one self-report item; ages 21–62; US; associations. Access: Full.

**S61.** Costa, P. T., Terracciano, A., & McCrae, R. R. (2001). Gender differences in personality traits across cultures. *Journal of Personality and Social Psychology* 81(2), 322–331. https://doi.org/10.1037/0022-3514.81.2.322
Type: secondary analysis, 26 cultures, N = 23,031. Key number: anxiety facet d = 0.40 in US adult norms (Table 2; the scanned table extracts imperfectly, so check the cell). Limits: self-report; general, not money, anxiety. Access: Full.

**S62.** Lind, T., Ahmed, A., Skagerlund, K., Strömbäck, C., Västfjäll, D., & Tinghög, G. (2020). Competence, confidence, and gender. *Journal of Family and Economic Issues* 41, 626–638. https://doi.org/10.1007/s10834-020-09678-9
Type: survey, 2,063 Swedish adults. Key number: female coefficient on financial anxiety 0.079 to 0.186 across six models (supplementary table S4). Limits: scale units not checked, so no d. Access: Abstract and supplementary tables (publisher text refused my automated access; the second reviewer read it in full and confirmed the direction).

**S63.** Weber, E. U., Blais, A.-R., & Betz, N. E. (2002). A domain-specific risk-attitude scale. *Journal of Behavioral Decision Making* 15, 263–290. https://doi.org/10.1002/bdm.414 (copy: https://elke-u-weber.com/media/2002_journalofbehavioraldecisionmaking_weber_1.pdf)
Type: questionnaire studies, US undergraduates (Study 1: 560; Study 2: 121 of them; Study 3: 357). Limits: students; small financial subscales, one with low reliability; d values are mine from Exhibit 3. Access: Full.

**S64.** Harris, C. R., Jenkins, M., & Glaser, D. (2006). Gender differences in risk assessment: Why do women take fewer risks than men? *Judgment and Decision Making* 1(1), 48–63. https://doi.org/10.1017/S1930297500000346
Type: questionnaire, 657 participants (389 female, 268 male). Limits: hypothetical; mediation is partial and correlational; d values are mine from Table 1. Access: Full.

**S65.** Cross, C. P., Copping, L. T., & Campbell, A. (2011). Sex differences in impulsivity: A meta-analysis. *Psychological Bulletin* 137(1), 97–130. https://doi.org/10.1037/a0021591
Type: meta-analysis, 741 effect sizes, 277 studies. Author manuscript: https://research-repository.st-andrews.ac.uk/bitstream/handle/10023/2161/Cross2011PsychBullSexDifferences_WithAppendix1.pdf (Table 4, reward; Table 5, punishment). Limits: not finance. Access: Full (reward and punishment results, discussion).

**S66.** Cross, C. P., Cyrenne, D.-L. M., & Brown, G. R. (2013). Sex differences in sensation-seeking: a meta-analysis. *Scientific Reports* 3, 2486. https://doi.org/10.1038/srep02486
Type: meta-analysis of Sensation Seeking Scale V, 1978–2012, 323 effect sizes. Limits: dated questionnaire items. Access: Full.

**S67.** Bandiera, O., Parekh, N., Petrongolo, B., & Rao, M. (2022). Men are from Mars, and women too. *Economica* 89(S1). https://doi.org/10.1111/ecca.12407 (read: CEP Discussion Paper 1820, https://cep.lse.ac.uk/pubs/download/dp1820.pdf)
Type: Bayesian meta-analysis plus expert survey. Key number: 0.094 (s.e. 0.054; 2.5–97.5%: −0.015 to 0.200); simple pooling gives 0.114. Limits: lab and economics literature; working-paper version. Access: Full.

**S68.** Bouchouicha, R., Deer, L., Eid, A. G., McGee, P., Schoch, D., Stojic, H., Ygosse-Battisti, J., & Vieider, F. M. (2019). Gender effects for loss aversion: Yes, no, maybe? *Journal of Risk and Uncertainty* 59, 171–184. https://discovery.ucl.ac.uk/10089164/1/Bouchouicha2019_Article_GenderEffectsForLossAversionYe.pdf
Type: re-analysis of experimental data across countries under four definitions. Access: Full.

**S69.** Jacobsen, B., Lee, J. B., Marquering, W., & Zhang, C. Y. (2014). Gender differences in optimism and asset allocation. *Journal of Economic Behavior & Organization* 107, 630–651. https://www.pure.ed.ac.uk/ws/files/19034597/gender_differences_in_optimism.pdf
Type: confidence polls and household survey data. Limits: observational; I read the abstract and introduction of the repository version. Access: Full, abstract used.

**S70.** Dellosa, G., & Browne, M. (2024). The influence of age on gambling problems worldwide. *Journal of Behavioral Addictions*. https://pmc.ncbi.nlm.nih.gov/articles/PMC11457025 (read through Europe PMC)
Type: meta-analysis; gender estimate from 19 studies, 136,170 respondents. Key numbers: odds ratio 3.44 (2.60–4.56); I² about 72. Limits: methods and figure say odds ratio, other text says relative risk; screening thresholds are pooled; high heterogeneity. Access: Full.

**S71.** Tran, L. T., Wardle, H., Colledge-Frisby, S., et al. (2024). The prevalence of gambling and problematic gambling. *Lancet Public Health*. https://doi.org/10.1016/S2468-2667(24)00126-9
Type: meta-analysis, 68 countries and territories. Copy read: https://eprints.gla.ac.uk/330496/3/330496.pdf. Key numbers: problematic gambling, women 1.0% (0.5–1.8), men 2.2% (0.9–3.3). Limits: mixed screening instruments; mostly high-income samples. Access: Full.

**S72.** Gambling Commission (2025). Gambling Survey for Great Britain, annual report 2024: Problem Gambling Severity Index. https://www.gamblingcommission.gov.uk/report/gambling-survey-for-great-britain-annual-report-2024-official-statistics/gsgb-annual-report-2024-problem-gambling-severity-index
Type: official statistics. Limits: the Commission says this survey reads higher than face-to-face ones. Access: Full page.

**S73.** Gallup (2025). Cryptocurrency has limited Main Street appeal. https://news.gallup.com/poll/692777/cryptocurrency-limited-main-street-appeal.aspx
Type: panel survey, 2,017 US adults, June 2025. Access: Full article (read through a page-reading tool).

**S74.** Gino, F., Brooks, A. W., & Schweitzer, M. E. (2012). Anxiety, advice, and the ability to discern. *Journal of Personality and Social Psychology* 102(3), 497–512. https://doi.org/10.1037/a0026413
Type: eight experiments. Copy read: https://faculty.wharton.upenn.edu/wp-content/uploads/2014/06/Anxiety-and-Advice_2.pdf. Key point (p. 500): no gender or age main effects or interactions. Limits: induced anxiety; not an app setting. Access: Full.

**S75.** MacGeorge, E. L., Graves, A. R., Feng, B., Gillihan, S. J., & Burleson, B. R. (2004). The myth of gender cultures. *Sex Roles* 50, 143–175. https://doi.org/10.1023/B:SERS.0000015549.88984.8d
Type: three studies of supportive communication. Limits: personal troubles, not money. Access: Abstract only.

**S76.** Brown, A. L., Imai, T., Vieider, F. M., & Camerer, C. F. (2024). Meta-analysis of empirical estimates of loss aversion. *Journal of Economic Literature* 62(2), 485–516. https://doi.org/10.1257/jel.20221698 (read: 2021 discussion paper, https://rationality-and-competition.de/wp-content/uploads/2021/01/275.pdf)
Limits: I searched the text for gender terms and found them only in references. Access: Full, abstract used.

**S77.** Allami, Y., Hodgins, D. C., Young, M., et al. (2021). A meta-analysis of problem gambling risk factors in the general adult population. *Addiction* 116, 2968–2977. https://doi.org/10.1111/add.15449
Type: meta-analysis, 104 studies. Key numbers: internet gambling OR 7.59 (5.24–10.99); male gender OR 2.08 (1.90–2.29), 92 studies; among nine studies by age, OR 2.88 to 4.19. Limits: correlational; gambling products, not investment apps. Access: Full (read through Europe PMC).

**S78.** Bastiansen, M. H. A., Kroon, A. C., & Araujo, T. (2022). Female chatbots are helpful, male chatbots are competent? *Publizistik* 67, 601–623. https://d-nb.info/1281911178/34
Type: online experiment, 136 participants. Limits: small, not representative, not finance; a null result in a small study is weak. Access: Full.

**S79.** Thöni, C., & Volk, S. (2021). Converging evidence for greater male variability in time, risk, and social preferences. *PNAS* 118(23). https://doi.org/10.1073/pnas.2026112118
Access: Abstract only.

**S80.** Kinch, M. A., & Buell, R. W. Mitigating the negative effects of customer anxiety through access to human contact. Harvard Business School Working Paper 19-089. https://www.hbs.edu/ris/Publication%20Files/19-089_41436e5b-f067-4040-9281-5069a1474b3d.pdf
Type: field experiment at a credit union plus lab studies. Limits: working paper; mitigation shown for service-related anxiety only (Experiment 3B shows none for unrelated anxiety); no gender analysis checked. Access: Full (relevant experiments).

**S81.** Tamres, L. K., Janicki, D., & Helgeson, V. S. (2002). Sex differences in coping behavior. *Personality and Social Psychology Review* 6(1), 2–30. https://doi.org/10.1207/S15327957PSPR0601_1
Type: meta-analysis. Limits: I have no effect size or moderator tables. Access: Abstract only (Crossref record).

**S82.** Roozen, I., et al. (2025). Gendered AI in banking services: the influence of financial chatbots' gender on consumer behaviour. *International Journal of Bank Marketing* 43(6), 1231. https://doi.org/10.1108/IJBM-07-2024-0421
Type: online between-subjects experiment, 420 participants aged 18–75. Limits: effect sizes, sample and user-gender analysis not seen; stated intention. Access: Abstract only (Crossref record).

**S83.** Kim, Shin, & Oh (2025). Optimizing communication design for robo-advisors: the effects of investor types and information strategies. *Archives of Design Research*. https://aodr.org/_PR/view/index.php?aidx=46040&bidx=4169
Type: 2×2 mixed experiment, 79 adult investors. Key number: interaction for continued-use intention F(1,77) = 4.87, p = .03. Limits: small; simulated losses; content changes together with framing; several null outcomes. Access: Full.

**S84.** Fehr-Duda, H., de Gennaro, M., & Schubert, R. (2006). Gender, financial risk, and probability weights. *Theory and Decision* 60, 283–313 (2004 working paper: https://www.econstor.eu/bitstream/10419/171475/1/wp-04-031.pdf)
Type: incentivised lab experiment. Limits: older lab study. Access: Summary only (search-result abstract; the repository refused my automated access; the second reviewer read the working paper's methods and results).

### K. Motivation: achievement or safety (added 7 December 2026)

**S85.** Gutermuth, D., & Hamstra, M. R. W. (2024). Are there gender differences in promotion–prevention self-regulatory focus? *British Journal of Psychology* 115(2), 306–323 (online 20 November 2023). https://doi.org/10.1111/bjop.12688
Type: literature review plus secondary analysis of the authors' data and the representative Dutch LISS panel. Key finding: women more prevention-focused, "highly consistent"; promotion gap much smaller and only in European samples. Limits: effect sizes, sample sizes and measures not seen. Access: Abstract only (Europe PMC record; publisher and Ovid full text refused).

**S86.** Schmalbach, B., Zenger, M., Spina, R., Steffens-Guerra, I., Kliem, S., Michaelides, M., & Hinz, A. (2017). Gain +1 or avoid −1: Validation of the German Regulatory Focus Questionnaire (RFQ). *BMC Psychology* 5, 40. https://doi.org/10.1186/s40359-017-0207-y (copy read: https://eprints.chi.ac.uk/id/eprint/3153/1/BMC2017%20Gain%20%2B1%20or%20Avoid%20-1%20-%20Validation%20of%20German%20RFQ.pdf)
Type: online questionnaire study. Sample: 1,024 adults, 80.2% women, mean age about 29. Key numbers: prevention, women higher, d = 0.29 (0.13 to 0.46); promotion d = 0.02 (−0.18 to 0.15). Limits: women over-represented; online convenience sample; Germany. Access: Full.

**S87.** Schwartz, S. H., & Rubel, T. (2005). Sex differences in value priorities: cross-cultural and multimethod studies. *Journal of Personality and Social Psychology* 89(6), 1010–1028. https://doi.org/10.1037/0022-3514.89.6.1010
Type: 127 samples, 70 countries, N = 77,528. Key numbers: median d = 0.15, maximum 0.32 (power); men higher on achievement; women higher on security, less consistently; culture explains much more. Review 3 reports from the full Table 6: achievement d = 0.20 (men higher), security d = 0.14 (women higher). Limits: I could not open the table, so those two values rest on review 3. Access: Abstract and table titles only (Academia page; full PDF needs a login; the CiteSeerX copy did not load for me).

**S88.** Borwein, S., Magistro, B., Alvarez, R. M., Bonikowski, B., & Loewen, P. J. (2026). Explaining women's skepticism toward artificial intelligence: the role of risk orientation and risk exposure. *PNAS Nexus* 5(1), pgaf399. https://doi.org/10.1093/pnasnexus/pgaf399
Type: survey with a preregistered experiment and open-ended answers. Sample: about 3,000 analysed (of 6,056) US and Canadian adults, YouGov, November 2023. Key numbers: risks-outweigh-benefits agreement about 11% higher for women; gap only among risk-averse; at 30% chance of job gains support 2.63 (2.52–2.74) women against 2.98 (2.86–3.10) men, no significant gap at 100%; men higher factual AI knowledge. Limits: opt-in panel; workplace adoption, not a personal assistant; women's more frequent "don't know" may partly be response style (the authors argue it is also real uncertainty). Access: Full (PDF text read).

**S89.** Venkatesh, V., Morris, M. G., & Ackerman, P. L. (2000). A longitudinal field investigation of gender differences in individual technology adoption decision-making processes. *Organizational Behavior and Human Decision Processes* 83(1), 33–60. https://doi.org/10.1006/obhd.2000.2896 (copy read: https://zenodo.org/records/897607/files/article.pdf)
Type: five-month field study. Sample: 355 workers introduced to new software. Key numbers (Table 3, early intention): attitude β = .59 men, .34 women; subjective norm .10 and .31; perceived behavioural control .02 and .27; differences significant. Limits: old, one setting; attitude was not split into usefulness and risk. Access: Full.

**S90.** Kaplan, A. D., Kessler, T. T., Brill, J. C., & Hancock, P. A. (2023). Trust in artificial intelligence: meta-analytic findings. *Human Factors* 65(2), 337–359 (online 2021). https://doi.org/10.1177/00187208211013988
Type: meta-analysis, 65 articles. Key number: gender, men trust AI more, d = 0.42 (0.17 to 0.67), k = 3. Appendix B places the gender evidence in automated vehicles (2 studies, d = 0.83) and a robot (1 study, d = 0.30); none in chatbots; the appendix's separate d-only overall estimate (0.46) differs from the main table, and the main-table value is used. Limits: only three studies for gender; no chatbot evidence on gender. Access: Full, appendix checked 7 December.

**S91.** Russo, C., Romano, L., Clemente, D., Iacovone, L., Gladwin, T. E., & Panno, A. (2025). Gender differences in artificial intelligence: the role of artificial intelligence anxiety. *Frontiers in Psychology* 16, 1559457. https://doi.org/10.3389/fpsyg.2025.1559457
Type: online questionnaire. Sample: 335 adults, 52.2% women, mean age 30, mostly Italian. Key numbers (Table 3, men against women): AI anxiety 3.52 and 4.00; positive attitudes 3.40 and 2.97; use 4.37 and 3.21; perceived knowledge 4.17 and 2.99; d values in 2.1B are my calculation. Limits: cross-sectional, convenience sample. Access: Full.

**S92.** Santini, F. de O., Jafar, S. H., Ladeira, W. J., & Rasul, T. (2025). Drivers of robo-advisors adoption in financial services: a meta-analytical study. *International Journal of Bank Marketing* 44(3), 439–453. https://doi.org/10.1108/IJBM-05-2025-0350
Type: meta-analysis, 41 studies, 17,558 respondents, 20+ countries. Key findings: women perceive greater usefulness of robo-advisers; the abstract suggests more algorithmic trust among women; the pooled effects of perceived risk and financial literacy were not statistically significant. Limits: gender was a meta-regression moderator; coefficients and coding not seen. Access: Abstract only.

**S93.** Singh, S., & Kumar, A. (2024). Investing in the future: an integrated model for analysing user attitudes towards robo-advisory services with AI integration. *Vilakshan – XIMB Journal of Management* 22(1), 158–175. https://doi.org/10.1108/XJM-03-2024-0046
Type: survey, structural model. Sample: 454 Indian fintech users and investors, 72.6% men, mostly students, 2022. Key numbers (Table 6): perceived risk to attitude, men β = .127 (p = .021), women −.130 (p = .152). Limits: student-heavy; reporting inconsistencies (the table legend marks p = .021 as p < .01; demographic counts total 468 against 454 analysed). Not used as evidence. Access: Full (PDF copy read 7 December: https://pdfs.semanticscholar.org/6399/f4adca72c586496db2043e0d92493333c5e8.pdf).

**S94.** Su, R., Rounds, J., & Armstrong, P. I. (2009). Men and things, women and people: a meta-analysis of sex differences in interests. *Psychological Bulletin* 135(6), 859–884. https://doi.org/10.1037/a0017364
Type: meta-analysis of 47 interest inventories, 503,188 respondents. Key number: things against people, d = 0.93. Limits: vocational interests, not finance or AI; size varies by inventory (0.08 to 0.79 average). Access: Abstract only (Europe PMC).

**S95.** Zhou, R., & Pham, M. T. (2004). Promotion and prevention across mental accounts: how financial products dictate consumers' investment goals. *Journal of Consumer Research* 31(1), 125–135. https://doi.org/10.1086/383429 (abstract read: https://business.columbia.edu/faculty/research/promotion-and-prevention-across-mental-accounts-how-financial-products-dictate)
Type: four experiments, more than 800 adults. Key finding: evaluating different financial products activates promotion or prevention and changes risk-taking. Limits: no gender analysis seen. Access: Abstract only.

**S96.** Counts, L. (2025). AI's gender gap. *Berkeley Haas Magazine*, Fall 2025. https://newsroom.haas.berkeley.edu/magazine/fall-2025/ais-gender-gap/
Type: magazine summary of the 2024 version of S22 (18 studies, about 143,000 people). Key points: women about 20% less likely to use generative AI; lower familiarity and confidence; more likely to view AI use as cheating and to worry about professional penalty. Limits: secondary; summarises the same evidence as S22, so it is not independent corroboration; no confidence intervals. Access: Full article.

**S97.** Humlum, A., & Vestergaard, E. (2025). The unequal adoption of ChatGPT exacerbates existing inequalities among workers. *PNAS* 122(1), e2414972121. https://doi.org/10.1073/pnas.2414972121 (copy read: https://knowledge.uchicago.edu/records/j95qg-jxd71)
Type: survey linked to Danish registers, with an information experiment. Sample: 17,907 workers in 11 occupations exposed to ChatGPT. Key numbers: women 16 pp less likely to have used ChatGPT for work within occupation, 12 pp within workplace and task mix; women about as optimistic about time savings, more uncertain; adjusting for that uncertainty cuts the residual gap from 11.8 to 10.4 pp; among non-intending workers who expect large savings, 45% of women cite need for training, men more often employer restrictions and confidentiality; the information treatment shifted beliefs but did not change use over two weeks. Limits: workplace use, Denmark, 2023–2024. Access: Full (main text; supplement not read).

**S98.** Morell-Mengual, V., Fernández-García, O., Berenguer, C., Ortega-Barón, J., Gil-Llario, M. D., & Estruch-García, V. (2025). Characteristics, motivations and attitudes of students using ChatGPT and other language model-based chatbots in higher education. *Education and Information Technologies* 30, 22257–22274. https://doi.org/10.1007/s10639-025-13650-1
Type: online questionnaire, January–May 2024. Sample: 974 Spanish university students (781 women, 189 men), convenience sample, mostly health and social sciences. Key numbers: motive "reduce study time" men 52%, women 31.8% (V = 0.174); "improve academic performance" 49.6% and 26.9% (V = 0.201); women more concerned about dependency, judging reliability and writing skills. Limits: self-report; ad hoc questionnaire without reliability data; students, not finance. Access: Full.

### L. Onboarding: interface versions, gender labels, tailoring (added 7 December 2026)

Opened on 2026-12-07.

**S99.** Vorvoreanu, M., Zhang, L., Huang, Y.-H., Hilderbrand, C., Steine-Hanson, Z., & Burnett, M. (2019). From gender biases to gender-inclusive design: An empirical investigation. *CHI 2019*, 1–14. https://doi.org/10.1145/3290605.3300283 (copy read: https://www.microsoft.com/en-us/research/uploads/prod/2019/02/GenderMag_cameraReady.pdf)
Type: GenderMag analysis, redesign, then between-subjects lab study. Sample: 20 faculty and graduate students (11 women, 9 men), US university. Key numbers: failures 13 (original) against 6 (redesign); per person, read from Figure 14, women 1.7 to 0.6, men 0.8 to 0.6; 3 of 20 had "pure" female- or male-typical style sets. Limits: tiny sample, academic search tool, not finance; the "pink and blue" point is an analysis, not a tested design. Access: Full. Supports: onboarding answer, 2.10.

**S100.** Santos, I., Pimentel, J. F., Wiese, I., Steinmacher, I., Sarma, A., & Gerosa, M. A. (2023). Designing for cognitive diversity: Improving the GitHub experience for newcomers. *ICSE-SEIS 2023*. https://doi.org/10.1109/ICSE-SEIS58686.2023.00007 (copy read: https://arxiv.org/abs/2301.10912)
Type: between-subjects experiment. Sample: 75 undergraduates (57 men, 18 women). Key numbers (Table IV): completion for under-served styles 48/72 to 72/76 (66.7% to 94.7%), others 58/72 to 79/80 (80.6% to 98.8%). Limits: few women, analysed by style; one task's percentages in the text disagree with Table IV; students, not finance. Access: Full. Supports: onboarding answer, 2.10.

**S101.** Murphy-Hill, E., Elizondo, A., Murillo, A., Harbach, M., Vasilescu, B., Carlson, D., & Dessloch, F. (2024). GenderMag improves discoverability in the field, especially for women. *ICSE 2024*. https://doi.org/10.1145/3597503.3639097 (copy read: https://cmustrudel.github.io/papers/icse24gendermag.pdf)
Type: five-year observational case study with self-reported gender and logs. Sample: 21,109 users before, 31,646 after. Key number: discoverability 2.4 times men's original level for both women and men after redesign. Limits: not randomised; one company's engineers. Access: Full (abstract, sample and limitations read). Supports: onboarding answer, 2.10.

**S102.** Kim, T., Barasz, K., Norton, M. I., & John, L. K. (2023). Calculators for women: When identity-based appeals alienate consumers. *Journal of the Association for Consumer Research* 8(1), 72–82. https://doi.org/10.1086/722691 (copy read: HBS Working Paper 19-086, "Calculators for Women: When Identity-Based Appeals Backfire", https://www.hbs.edu/ris/Publication%20Files/19-086_f206b1d6-2355-445d-85d0-22fbe9a2b23a.pdf)
Type: five online experiments. Key numbers (study 1, 321 adults): women chose purple 51.1% without and 24.1% with "for Women" (χ² = 13.58, p < .001); men 31.9% without and 47.3% with "for Men" (p = .06). Non-stereotyped appeals did not backfire (study 3). Limits: consumer goods; the journal version's numbering differs (studies 1–3a on women); I read the working paper, the journal version only as an abstract. Access: Full (working paper). Supports: onboarding answer, 2.10.

**S103.** Pape, M., Färber, T., Seiferth, C., Roth, T., Schroeder, S., Wolstein, J., Herpertz, S., & Steins-Loeber, S. (2022). A tailored gender-sensitive mHealth weight loss intervention (I-GENDO): Development and process evaluation. *JMIR Formative Research* 6(10), e38480. https://doi.org/10.2196/38480
Type: process evaluation of the intervention arm. Sample: 116 adults (77 women), Germany. Key numbers: of choices made, women-targeted version chosen by women 116/196 (59.2%) and men 47/84 (56%); 14.1% of choices left unmade; coach choice did not differ by sex (χ²(3) = 1.9, p = .60). Limits: health app; no outcome comparison of versions. Access: Full (Europe PMC). Supports: onboarding answer, 2.10.

**S104.** Śleboda, P., & Sobolev, M. (2026). Does framing a health app as tailored impact choice? *HICSS 2026*. https://doi.org/10.24251/hicss.2026.438
Type: two online experiments, US adults trying to lose weight. Key finding: gender-tailored names had no significant effect on preference, willingness to pay or perceived necessity; pictures did affect willingness to pay. Limits: hypothetical; sample sizes not seen. Access: Abstract only. Supports: 2.10.

**S105.** Noar, S. M., Benac, C. N., & Harris, M. S. (2007). Does tailoring matter? Meta-analytic review of tailored print health behavior change interventions. *Psychological Bulletin* 133(4), 673–693. https://doi.org/10.1037/0033-2909.133.4.673
Type: meta-analysis, 57 studies, N = 58,454. Key number: r = 0.074. Limits: health print materials; moderators listed without directions in the abstract. Access: Abstract only. Supports: onboarding answer, 2.10.

**S106.** Motyka, S., Grewal, D., Puccinelli, N. M., Roggeveen, A. L., Avnet, T., Daryanto, A., de Ruyter, K., & Wetzels, M. (2014). Regulatory fit: A meta-analytic synthesis. *Journal of Consumer Psychology* 24(3), 394–410. https://doi.org/10.1016/j.jcps.2013.11.004
Type: meta-analysis. Key point: the abstract describes moderators of regulatory-fit effects on evaluation, intention and behaviour; no effect sizes in it. Limits: no numbers used. Access: Abstract only. Supports: 2.10.

**S107.** Tinghög, G., Ahmed, A., Barrafrem, K., Lind, T., Skagerlund, K., & Västfjäll, D. (2021). Gender differences in financial literacy: The role of stereotype threat. *Journal of Economic Behavior & Organization* 192, 405–416. https://doi.org/10.1016/j.jebo.2021.10.015
Type: test-score data (n = 40,662) and online studies (n = 1,989) with a salience manipulation. Key finding (abstract): the gap persists in non-numerical financial texts, is not explained by displayed confidence, and has a significant indirect path through financial anxiety. Limits: the abstract does not state the direct effect of the salience manipulation. Access: Abstract only (publisher and repository pages behind bot checks). Supports: 2.10.

**S108.** Inglis, M., & O'Hagan, S. (2022). Stereotype threat, gender and mathematics attainment: A conceptual replication of Stricker & Ward. *PLOS ONE* 17(5), e0267699. https://doi.org/10.1371/journal.pone.0267699
Type: preregistered field replication. Sample: 1,169 students in five English schools. Key finding: no evidence that asking gender before the test lowered girls' scores (Bayes factors 8.1 and 46.1 for no effect). Limits: maths test for children, not finance onboarding. Access: Full. Supports: onboarding answer, 2.10.

**S109.** Lim, S., Schmälzle, R., & Bente, G. (2025). Artificial social influence via human-embodied AI agent interaction in immersive virtual reality (VR): Effects of similarity-matching during health conversations. *Computers in Human Behavior: Artificial Humans* 5, 100172. https://doi.org/10.1016/j.chbah.2025.100172
Type: VR experiment with gender-matched and mismatched agents. Key finding: opposite-gender agents tended to hold gaze longer, more so for men; women liked the agents more regardless of agent gender. Limits: sample size not seen; health topic. Access: Abstract only. Supports: 2.10.

**S110.** Peter, J., & Schuetz, J. (2026). Stereotypes, financial literacy, and confidence: An information provision experiment. CESifo Working Paper 12384. https://doi.org/10.65864/vi7yb8qyt3
Type: information provision experiment. Key finding (abstract): information about gender differences in numeracy raised men's confidence ("stereotype boost") and left women largely unaffected; information about age differences had no significant effect. Limits: working paper; sizes not seen. Access: Abstract only. Supports: 2.10.

**S111.** Women's World Banking (2018). It's as easy as A-B-C! How A/B testing helped onboard more women customers through mobile account referrals. Blog post, 28 May 2018. https://www.womensworldbanking.org/insights/its-as-easy-as-a-b-c-how-a-b-testing-helped-onboard-more-women-customers-through-mobile-account-referrals/
Type: organisation's account of an A/B test with ideas42 and JazzCash, Pakistan. Sample: six message groups of about 35,000 users each, plus a control. Key findings: all messages significantly raised the share sending invitations, by up to 60%; women-centric wording (women friends, mothers, sisters) made women users send significantly more referrals to women; men unchanged. Limits: no effect sizes or test statistics; outcome is referrals sent; market with very low account ownership among women; ideas42's own report not found. Access: Full (blog post). Supports: onboarding answer, 2.7, 2.10.

**S112.** Sharkey, T., Whatnall, M. C., Hutchesson, M. J., Haslam, R. L., Bezzina, A., Collins, C. E., & Ashton, L. M. (2020). Effectiveness of gender-targeted versus gender-neutral interventions aimed at improving dietary intake, physical activity and/or overweight/obesity in young adults (aged 17–35 years): a systematic review and meta-analysis. *Nutrition Journal* 19, 78. https://doi.org/10.1186/s12937-020-00594-0
Type: systematic review and meta-analysis of 107 randomised trials (30 gender-targeted, 77 neutral). Key numbers: effective trials, nutrition 6/6 against 17/23, activity 6/7 against 14/21, adiposity 5/14 against 13/22, none significant; no significant difference in the weight meta-analyses (3 gender-targeted of 7 studies in each); fruit and vegetables +158 g a day for gender-targeted trials (2 trials). Limits: indirect comparison between trials; health, not finance. Access: Full (Europe PMC; abstract, results and meta-analysis passages read). Supports: onboarding answer, 2.7, 2.10.

**S113.** Hunt, K., Wyke, S., Gray, C. M., Anderson, A. S., Brady, A., Bunn, C., et al. (2014). A gender-sensitised weight loss and healthy living programme for overweight and obese men delivered by Scottish Premier League football clubs (FFIT): a pragmatic randomised controlled trial. *Lancet* 383, 1211–1221. https://doi.org/10.1016/S0140-6736(13)62420-4
Type: pragmatic randomised trial. Sample: 747 men aged 35–65 with BMI of 28 or more. Key number: 4.94 kg (95% CI 3.95 to 5.94) more weight lost at 12 months than the waiting-list group. Limits: compared with a waiting list, not with a gender-neutral programme. Access: Abstract only (Europe PMC). Supports: 2.7, 2.10.

### How the extension was searched

About 55 web searches over both rounds, plus lookups in Europe PMC, Semantic Scholar, OpenAlex and Crossref and reference following. This is a narrative review, not a systematic one: I kept no date-stamped query log or screening list, so the families below are reconstructed.

- **Query families:** sex differences in impulsivity, sensation seeking, reward and punishment; domain-specific risk taking, perceived risk and expected benefit; market optimism; loss aversion and probability weighting; overconfidence; financial, trait and maths anxiety; gambling prevalence and crypto ownership; emotion and risk by gender; brain imaging of reward; supportive communication and coping; chatbot gender, warmth and style; anxiety, advice and human contact; robo-adviser communication; discrimination law.
- **Exclusion reasons:** not about gender and not usable for the design question; non-adult or clinical samples; secondary commentary where no primary source could be opened; results that disagree and could not be checked (emotion-by-gender experiments); maths-anxiety and brain-imaging results (too far from money decisions, or no usable gender comparison).
- **Seen but not used:** Zhang, Ma, Fu et al. (2026), *Personalizing emotion-aware conversational agents?*, *International Journal of Human–Computer Interaction*, https://doi.org/10.1080/10447318.2026.2675404. A search excerpt says men prioritised practical solutions and women emotional engagement. Relevant to manner of communication; the publisher refused access and Crossref has no abstract, so it is **unchecked** and could count against C7.
- **Not found:** a test of gender-specific agent profiles; a test of anxiety-matched tone with a gender breakdown.
- **Still partial:** S75, S79, S81, S82 abstract only; S62 abstract and supplement; S84 summary only; S81 effect sizes and moderators; forward-citation search (rate limit).
- **Motivation round (7 December 2026):** about 15 web searches plus Europe PMC, OpenAlex and Crossref lookups and direct PDF reads. Query families: sex differences in regulatory focus, values (achievement, security), technology acceptance by gender (usefulness, ease, risk), robo-adviser adoption by gender, gender gaps in generative-AI use, trust and anxiety. Not used: a Colombian regulatory-focus study with a null prevention gap (search excerpt only). Blocked or paywalled: full texts of S85 and S87 (review 3 read S87's table), the Harvard working paper behind S22 (review 3 read an 18-study version), the UTAUT papers of Venkatesh and colleagues from 2000 (MIS Quarterly) and 2003, and the UTAUT gender meta-analyses. Abstract only: S85, S87, S92, S94, S95; S93 partial.
- **Onboarding round (7 December 2026):** about 10 web searches plus OpenAlex, Crossref and Europe PMC lookups and direct PDF reads. Query families: gender-targeted or gender-split onboarding experiments; GenderMag studies (including any in finance); identity-labelled products; tailoring against segmentation; regulatory fit; asking gender and stereotype threat; matching agent and user gender; gender-targeted fintech. Not found: any test of male and female onboarding versions, or a GenderMag study of a finance or banking app. Seen but not used: Zogaj et al. (2023, *Journal of Business Research*, chatbot gender matching; no abstract retrieved), a GenderMag case study of a digital-ID app (search excerpt only), vendor onboarding case studies (not peer-reviewed), news about women-focused robo-advisers closing (anecdote, as S50). Blocked: the S107 full text (publisher and repository bot checks; not bypassed). Decisions: [finance-assistant-gender-pyramid-fixes-4.md](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-fixes-4.md).
- **Onboarding review 2 round (8 December 2026):** checked the three must-fix findings of a second onboarding review in their sources: Kim et al. study 3, the JazzCash blog post, Directive 2004/113/EC Articles 3–5, Regulation B §1002.5(b) and §1002.6(b)(9), ESMA paragraph 24, the Sharkey meta-analysis (full text) and the FFIT abstract. Added S111–S113.
- **Review 3 round (7 December 2026):** checked every review-3 finding in its source; added S97 and S98; full decisions in [finance-assistant-gender-pyramid-fixes-3.md](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-fixes-3.md). Figure values of S88 (4.87 against 4.38; 3.40 against 3.53) and S87's per-value d come from review 3; I could not extract them myself.

### Checks against the earlier file (`ai-gender-psychology.md`)

That file was built from search snippets. Where I opened the source, I use the source's own numbers. Differences and items left out:

- The 47.8% and 39.3% adoption figures belong to the 2026 update of the Harvard paper (76 sources), not to the 18-study 2024 version [S22].
- Stephany and Duszynski report 20.9% and 15.5% in the version I opened, not 20% and 14.7% [S23].
- Pew 2025: among the general public, gender differences on specific AI worries are mostly minimal; the large gaps are among experts [S21].
- Not used, because I could not confirm the gender finding in the source: Noh, Rim and Kim (SAGE Open 2026; the abstract has no gender result and the full text was blocked); the "opposite-gender voice" result of the MIT and OpenAI study (not found in the paper's text search); arXiv 2505.02151 (its abstract is about model overconfidence, not a gender gap).
- Not opened and not used: a 2026 Credit One Bank poll on sharing financial data with AI (access denied), the UNESCO report "I'd blush if I could" (access blocked), and the OECD/INFE 2023 financial literacy survey (access blocked).

### Sources cited only in the removed review files

The interim reviews were removed from this folder on 2026-12-08; they remain in git history at commit `8702a03`. These external links appeared only in them, so they are kept here. Each group names the review that cited them.

- [finance-assistant-gender-pyramid-review.md](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-review.md):
  - <https://www.researchgate.net/profile/James-Byrnes-2/publication/271767506_Gender_differences_in_risk_taking_A_meta-analysis/links/56e9904208ae95bddc29f1a6/Gender-differences-in-risk-taking-A-meta-analysis.pdf>
  - <https://www.mdpi.com/2674-1032/5/2/54>
  - <https://journals.sagepub.com/doi/10.1177/23780231241267131>
  - <https://link.springer.com/content/pdf/10.1007/s00779-024-01830-8.pdf>
  - <https://pubmed.ncbi.nlm.nih.gov/25581005/>
  - <https://www.sas.rochester.edu/psy/people/faculty/reis_harry/assets/pdf/CarothersReis_2012.pdf>
  - <https://pure.rug.nl/ws/portalfiles/portal/1422560989/bucher-koenen-et-al-2024-fearless-woman-financial-literacy-confidence-and-stock-market-participation.pdf>
  - <https://www.emerald.com/insight/content/doi/10.1108/APJML-09-2023-0939/full/html>

- [finance-assistant-gender-pyramid-review-2.md](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-review-2.md):
  - <https://www.ebi.ac.uk/europepmc/webservices/rest/PMC11457025/fullTextXML>
  - <https://link.springer.com/article/10.1007/s10834-020-09678-9>
  - <https://onlinelibrary.wiley.com/doi/10.1111/add.15449>
  - <https://journals.sagepub.com/doi/10.1207/S15327957PSPR0601_1>
  - <https://www.emerald.com/ijbm/article-abstract/43/6/1231/1263446/Gendered-AI-in-banking-services-the-influence-of?redirectedFrom=fulltext>
  - <https://www.cambridge.org/core/services/aop-cambridge-core/content/view/3386EA020D940A2805EA3785662E7832/S1930297500000346a.pdf/gender_differences_in_risk_assessment_why_do_women_take_fewer_risksthan_men.pdf>

- [finance-assistant-gender-pyramid-review-3.md](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-pyramid-review-3.md):
  - <https://link.springer.com/article/10.1186/s40359-017-0207-y>
  - <https://link.springer.com/article/10.1007/s10639-025-13650-1>
  - <https://knowledge.uchicago.edu/record/14367/files/humlum-vestergaard-2024-the-unequal-adoption-of-chatgpt-exacerbates-existing-inequalities-among-workers.pdf>
  - <https://www.hbs.edu/ris/Publication%20Files/GenderGapsGenerativeAI%20%285%29_9a0023d1-eb7a-4466-b6d1-bc27fb11e1ad.pdf>
  - <https://arxiv.org/pdf/2601.03880v2>
  - <https://www.emerald.com/ijbm/article/44/3/439/1303269/Drivers-of-robo-advisors-adoption-in-financial>
  - <https://citeseerx.ist.psu.edu/document?doi=06c26dfe7714ce7ebc86ab0fc36f46a629d455b7&repid=rep1&type=pdf>
  - <https://journals.sagepub.com/doi/10.1177/00187208211013988>
  - <https://citeseerx.ist.psu.edu/document?doi=01998624d822c9609c906959a30bcd0c06fd068f&repid=rep1&type=pdf>
  - <https://pubmed.ncbi.nlm.nih.gov/19883140/>
  - <https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1559457/full>
  - <https://revistas.usantotomas.edu.co/index.php/diversitas/article/view/2834>

- [finance-assistant-gender-onboarding-review.md](https://github.com/dmitry-v-ko/web-design/blob/8702a03/docs/research/finance-assistant-gender-onboarding-review.md):
  - <https://pubmed.ncbi.nlm.nih.gov/17592961/>
  - <https://eprints.lancs.ac.uk/id/eprint/67664>
  - <https://ideas.repec.org/a/eee/jeborg/v192y2021icp405-416.html>
