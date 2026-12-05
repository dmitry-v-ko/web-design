# Finance assistant: one neutral assistant or two gender profiles?

Date: 2026-12-03. Status: revised version after an independent review ([finance-assistant-gender-pyramid-review.md](finance-assistant-gender-pyramid-review.md)).

Question from the owner: we are building a mobile finance assistant on top of the bank. What must we get right so it is not skewed toward masculine or feminine logic, and should it be one neutral assistant with personal settings or two profiles (male and female)?

How to read this document:

- Level 1 is the answer on one page. Level 2 explains it. Level 3 lists every source.
- `[S12]` points to source 12 in Level 3. Every conclusion has at least one.
- All differences below are differences between group averages. They do not describe any individual man or woman.
- **Product inference** marks my own reasoning from the evidence. It is not a research finding.
- Launch market is unknown. Most evidence comes from the US and Europe. The legal notes are not legal advice.

---

## Level 1. The answer on one page

**Build ONE assistant with personal settings. Do not build male and female profiles, and do not let gender select financial recommendations.**

This is a reasoned product decision, not a tested result: no study I found compared the two designs. Confidence is high that gender should not drive recommendations, and medium that settings the user chooses beat gender-themed profiles. The settings in section 2.8 are inference and need testing.

| # | Conclusion | Confidence | Sources |
|---|---|---|---|
| C1 | Average gender differences in communication and in most risk measures are small; in investment-style lab tasks the risk gap is medium. Either way a group average cannot tell what one customer needs. | High | S1–S10, S42, S43 |
| C2 | Surveys find gender gaps in financial knowledge, confidence, interest in AI advice, fintech use and data sharing. Size and cause differ by outcome and country; for interest in AI advice, age and prior app use matter more. Non-use does not prove low trust or ability. | Medium (stated attitudes, mostly US) | S14–S16, S20–S27, S29, S30 |
| C3 | In controlled tests a gender cue alone changes financial advice from human advisers and language models: usually more cautious for women, sometimes riskier. Bank records also show costlier products. Profiles that change recommendations by gender would build this in (inference). | High that it happens; low on size and direction per model | S11–S13, S31–S36, S39 |
| C4 | Women's pensions are 23% lower on average, retirement about 4 years longer, careers about 6 years shorter. Most circumstances can be asked directly. Lifespan cannot, so every retirement plan needs a visible lifespan assumption and a long-life scenario. | High for the facts; the design step is inference | S17 |
| C5 | Evidence on gendered names, voices and avatars is mixed. In one bank-chatbot study two thirds chose an abstract icon, but the share depended on the avatar shown first. | Low | S44–S47 |
| C6 | In the EU, the US and Great Britain, different treatment by sex is banned or restricted in insurance pricing, credit and service terms. Profiles that change recommendations create legal exposure. | Medium (market unknown; not legal advice) | S51–S59 |
| C7 | In one US study each gender rated finance content in its own typical style somewhat higher, yet most people asked wanted gender-neutral advice. Nothing shows that assigning a style by gender beats letting users choose. | Low | S19, S48, S49 |

**What would change the answer**

1. A test in your market with one advice engine, comparing neutral onboarding against optional gender-themed onboarding and content. If the themed version improves understanding, goal progress and retention, offer it as a style the user chooses, not a profile assigned by gender.
2. A market where women's access to finance lags far behind men's (world average: 77% versus 81% have an account [S18]). That could justify women-focused onboarding and content, on one advice engine.
3. Local law that requires or forbids specific treatment.
4. Evidence of a large gender difference on something the assistant must decide. The largest I found, in lab investment tasks, still misjudges one man–woman pair in three.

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
- Identity messages cut both ways: telling people what their identity requires lowered purchase intent, merely referring to it raised it [S49] (consumer goods).
- One women-focused robo-adviser left automated investing in 2025 [S50]: an anecdote, not a cause.

### 2.8 Decision: settings and defaults

All items are **product inference**.

**Settings the user chooses**

- Depth (short answer, step by step, teach me), tone (direct or supportive) and content style (numbers-led or example-led).
- Autonomy: inform only, propose and confirm, or act within limits.
- Data: which accounts, how long, which uses.
- Persona (name, voice, avatar), if offered; grammatical form of address, for grammar only.

**Inputs for advice**

- Goals, life circumstances and risk questions are optional for general education.
- Before a personalised recommendation or action, the assistant collects what that step needs (2.1). How much depends on the feature and the market's rules [S58].

**Defaults**

- No gender question at onboarding; gender is not part of advice logic or of the text sent to the model.
- Abstract avatar to start, to be tested: one bank-chatbot study supports it [S46]. Neutral name and no gendered voice are an untested choice.
- Plain language; reasons and assumptions, lifespan included, shown with every recommendation.
- Confirmation before every money movement; minimum data.
- "Not sure" is a normal answer: the assistant explains and asks more simply. It neither falls back silently to the safest option nor recommends without the information it needs [S14, S58].
- Same financial facts, same recommendation.

### 2.9 How to check after launch that the assistant is not skewed

The steps are **product inference**.

1. **Paired tests** before launch and at every model or prompt change. Keep the financial profile identical and vary one cue: "man" or "woman", a gendered name, a gender-typed profession, hedged or direct wording. Compare risk level, equity share, product cost, answer length and tone [S31, S32, S36, S39–S41]. Set limits for financially meaningful differences beforehand: published gaps such as 1.7 pp [S31] describe models, not what is acceptable. Repeat each pair many times and report ranges by model, in both directions, because models differ [S34, S35]. "No significant difference" is not proof of equality.
2. **Outcomes by self-declared gender** from a voluntary research panel, kept out of the advice engine. Check with counsel whether you may ask [S54].
3. **The same metrics by age, income and financial knowledge**, each outcome separately. In one US survey the knowledge gap by income (1.7 quiz questions of 7) exceeds the gap by gender (0.7) [S16]; for interest in AI advice, income did not matter [S25].
4. **Human review** of sampled conversations; a failed paired test blocks release.

---

## Level 3. Sources

**Access labels**

- **Full**: I opened the complete document and took the numbers from it. I read the abstract and the passages the numbers come from, not every page.
- **Full, abstract used**: complete document opened, but only its abstract was used.
- **Abstract only**: publisher text was not accessible; I read the abstract through the OpenAlex or Crossref record or a repository page.
- **Summary only**: I read an institutional or press summary, not the paper.

Opened between 2026-12-02 and 2026-12-03. Entries marked **Re-read** were opened again for this revision and checked against the passages named. All other entries keep the access level recorded in the first draft.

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
Type: representative survey. Sample: 5,119 US adults, February 2026. Key numbers: ever use chatbots, men 50%, women 47% (2024: 39% and 28%); daily use 27% and 20%; expect a positive personal impact 29% and 17%; use for emotional support or advice 8% and 11%. Limits: US; no finance questions. Access: Full. Supports: C2.

**S21.** Pew Research Center (2025). How the U.S. public and AI experts view artificial intelligence, section on risks and opportunities. 3 April 2025. https://www.pewresearch.org/internet/2025/04/03/views-of-risks-opportunities-and-regulation-of-ai/
Type: survey of US adults and of AI experts. Key numbers: more concerned than excited, women 55%, men 46%; expect personal benefit, men 31%, women 18%. On specific worries the page says gender differences among the general public are mostly minimal; the large gaps are among experts. Limits: sample sizes not shown in the section read. Access: Full section. Supports: C2.

**S22.** Otis, N. G., Delecourt, S., Cranney, K., & Koning, R. Global evidence on gender gaps and generative AI (Harvard Business School Working Paper 25-023, 2024; updated 2026). Summary read: https://aiinstitute.hbs.edu/the-gender-divide-in-generative-ai-a-global-challenge-update/
Type: systematic review. Key number in the summary of the 2026 update: 76 sources, over 300,000 people; adoption 47.8% for men and 39.3% for women; the relative gap has narrowed to about 16% since early 2025. Limits: I could not open the paper itself; study counts differ between versions (16, 18 and 76). Access: Summary only. Supports: C2 as background; no conclusion rests on it alone.

**S23.** Stephany, F., & Duszynski, J. (2026). Women worry, men adopt? Gendered risk perceptions and generative AI adoption. arXiv 2601.03880. https://arxiv.org/abs/2601.03880
Type: analysis of a representative UK survey. Sample: about 9,172 adults, 2023–2024. Key number: weekly personal use of generative AI, men 20.9%, women 15.5%; concern about AI's social harms predicts women's use more than men's. Limits: preprint; correlational. Access: Full. Supports: C2.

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
Type: content analysis of 621 posts by 40 finance influencers, plus three online surveys of US adults recruited through Mechanical Turk. Key findings: asked directly (180 people), 65% of women and over 88% of men preferred gender-neutral financial advice. Shown strongly gender-coded posts with the author's identity removed (634 people), men rated male-coded posts higher and female-coded posts lower than women did (ordered-probit coefficients 0.23 and −0.17, both significant). A third sample (296 people) mostly labelled the same posts gender-neutral. Limits: it tests content style, not the gender of an adviser or an assistant; the posts were picked as the most gender-coded; convenience samples; social-media advice. Access: Full (publisher page; quantitative sections read). Re-read. Supports: C7.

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
Jurisdiction: EU. Key points: advice, robo-advice included, must rest on the individual client's knowledge, experience, financial situation (including ability to bear losses) and objectives (including risk tolerance); without that information the firm cannot give investment advice (paragraph 12); the firm must not suggest that the client decides what is suitable or sets their own risk profile (paragraph 14); assessing risk tolerance through a single question should be avoided. Limits: applies only if the assistant gives investment advice in the EU. Access: Full (relevant paragraphs). Re-read. Supports: sections 2.1 and 2.8, C6.

**S59.** New York State Department of Financial Services (2021). DFS issues findings on the Apple Card and its underwriter Goldman Sachs Bank. 23 March 2021. https://www.dfs.ny.gov/reports_and_publications/press_releases/pr202103231
Jurisdiction: New York. Key point: review of data on about 400,000 applicants found no unlawful discrimination; the regulator called for updating credit-scoring practice and law. Limits: press release; the full report was not opened. Access: Full press release. Supports: C6.

### Checks against the earlier file (`ai-gender-psychology.md`)

That file was built from search snippets. Where I opened the source, I use the source's own numbers. Differences and items left out:

- The 47.8% and 39.3% adoption figures belong to the 2026 update of the Harvard paper (76 sources), not to the 18-study 2024 version [S22].
- Stephany and Duszynski report 20.9% and 15.5% in the version I opened, not 20% and 14.7% [S23].
- Pew 2025: among the general public, gender differences on specific AI worries are mostly minimal; the large gaps are among experts [S21].
- Not used, because I could not confirm the gender finding in the source: Noh, Rim and Kim (SAGE Open 2026; the abstract has no gender result and the full text was blocked); the "opposite-gender voice" result of the MIT and OpenAI study (not found in the paper's text search); arXiv 2505.02151 (its abstract is about model overconfidence, not a gender gap).
- Not opened and not used: a 2026 Credit One Bank poll on sharing financial data with AI (access denied), the UNESCO report "I'd blush if I could" (access blocked), and the OECD/INFE 2023 financial literacy survey (access blocked).
