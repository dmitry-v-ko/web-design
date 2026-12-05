# Finance assistant review

Independent critic review, 3 December 2026. Reviewed `finance-assistant-gender-pyramid.md` and its predecessor `ai-gender-psychology.md`; changed neither. Line references below refer to the reviewed draft, SHA-256 `737818397402986651d4dd8d66b5162bcd21c9a3225b00621fb8f62dd2cc0994`.

**Verdict: revise the evidence summaries before approving the document. Keep the recommendation of one assistant with personal settings as a reasoned product decision.** The draft explicitly admits that no opened study directly compares that design with two gender profiles. Its strongest rationale is individual needs assessment plus protection against discriminatory advice. Several headline claims go beyond that rationale, and the rebuttal of the alternative confuses content preferences with avatar preferences.

There are **7 findings: 4 must fix, 3 should fix, 0 optional**. Checked all **59 source records and 64 distinct literal URLs**, at the access levels listed below. **10 source-to-claim checks need correction or qualification**: S8, S11, S25, S26, S29, S31, S34, S46, S48 and S49. This includes version and scope corrections, not ten false studies. S53 remains content-unverified. No fabricated reference, confirmed wrong-work link or confirmed HTTP 404 was found.

## Quality criteria

| Criterion | Verdict | Evidence |
|---|---|---|
| 1. Every conclusion has a checkable source | Partly met | Every C1–C7 has source IDs; all IDs resolve internally. But C1–C3 and the persona rebuttal overstate what those sources establish (F1–F4). S53's content could not be independently verified. |
| 2. Weak or contested evidence is named directly | Partly met | Access labels, geography, preprint status, competing risk reviews and absence of a direct product comparison are unusually explicit. Those qualifications do not consistently survive into Level 1; S34's contrary direction and S49's contrasting treatment are missing. |
| 3. No stereotypes presented as facts | Met | The opening states that group averages do not describe individuals; settings are not assigned by gender. The problems below concern overgeneralization and selective interpretation, rather than claims that all men or women have a fixed trait. |
| 4. Effect sizes and uncertainty stated where known | Partly met | Many useful d, percentage-point and odds-ratio estimates; correctly labelled illustrative calculations. But S8's adjusted coefficient is used as a population d, several known intervals are omitted, and S34's available effect is absent (F1, F3). |
| 5. One versus two answer explicit and justified | Met | The first sentence answers plainly; the recommendation has a defensible individual-assessment rationale and an explicit inference caveat. It is not experimentally established superiority. F4–F6 identify qualifications needed before implementing its defaults. |

## Findings

### F1 — must fix: the headline overlap claim is broader than the evidence, and one input is not a raw d

**Place:** C1, line 25; §2.1, lines 57–61; S8.

**Problem:** “roughly 90% or more” is presented as a general property of finance-relevant risk differences. The same section acknowledges task dependence and d≈0.40. The 0.168 from S8 is an adjusted regression coefficient, not the unconditional standardized difference required for the draft's random-pair interpretation. Correct arithmetic does not fix this mismatch.

**Proof:** [S8, supplementary Table S1](https://docs.iza.org/dp12059.pdf) reports conditional female risk coefficient −0.168 (SE 0.013), versus unconditional −0.227 (SE 0.016). [S6](https://docs.iza.org/dp8184.pdf) finds substantially larger differences for investment-framed tasks. [S7](https://www.bu.edu/eci/files/2020/01/12-05NelsonRiskAverse.pdf) supplies the d≈0.40 survey example already acknowledged in the draft. Under the draft's own normal/equal-variance assumptions, d=0.40 gives 84.1% overlap, not 90%+. These results still do not justify assigning individual risk by gender.

**Concrete fix:** Replace C1 with: “Average differences in communication and many risk tasks are small, but risk estimates vary by task and population. Group averages do not reliably identify an individual's needs; measure those needs directly.” Label S8 as an adjusted association. Retain the overlap illustration only for a specified raw d and state that it is a model-based illustration, not measured overlap. Replace “barely better than a coin toss” with “too imprecise to replace an individual assessment.” The [primary S4 PDF](https://www.researchgate.net/profile/James-Byrnes-2/publication/271767506_Gender_differences_in_risk_taking_A_meta-analysis/links/56e9904208ae95bddc29f1a6/Gender-differences-in-risk-taking-A-meta-analysis.pdf), Table 1, confirms weighted d=0.13, 95% CI [0.12, 0.14]; cite it directly, while retaining its broad, older, non-financial sample limitation.

### F2 — must fix: C2 turns different outcomes into one explanation and an unsupported ranking

**Place:** C2, line 26; §§2.2 and 2.5, lines 65 and 91; §2.9 item 3, line 155; S25, S26, S29.

**Problem:** Financial knowledge, confidence, adoption, delegation and privacy preferences are not interchangeable measures of trust. “Age, income and education move the same measures more than gender does” is not established across them; “move” also implies causation. Two source summaries broaden the measured outcome or explanation.

**Proof:** [S25's full article](https://www.financialplanningassociation.org/learning/publications/journal/JUL26-ai-based-financial-advice-who-interested-OPEN) reports no association between income and interest in AI financial advice after its controls; gender OR=0.66 and fintech-use OR=2.20 do not establish the proposed universal ordering. [S16](https://www.finrafoundation.org/NFCSReport2024) supports the specific descriptive literacy comparison, 1.7 questions by income versus 0.7 by gender, not a ranking for every outcome. [S26's full paper](https://www.bis.org/publications/working-paper-931-fintech-gender-gap.pdf) measures the cited 29%/21% for fintech **entrants**, not all financial technology including incumbent banks. In [S29](https://www.bis.org/publications/working-paper-1187-nothing-hide-gender-and-age-differences-willingness-share-data.pdf), the approximately 40% explanation includes financial literacy/numeracy alongside attitudes; it is not attitudes alone or an identified causal mechanism.

**Concrete fix:** Replace C2 with: “Several surveys find gender gaps in financial knowledge, confidence, interest in AI advice and financial-data sharing. Their size and explanation vary by outcome and country. Measure these needs separately; do not infer low trust or low ability from gender or non-use.” In §2.9 say “The literacy gap by income is larger in S16; assess other outcomes separately.” Correct the S26 entrant scope and the S29 list of explanatory variables. Preserve privacy refusal as a valid preference, not automatically an onboarding deficit.

### F3 — must fix: C3 overstates identification and omits the opposite direction in S34

**Place:** C3, line 27; §2.6, lines 99–101; S11 and S34.

**Problem:** The headline's “financial facts are identical” merges observational bank records with controlled audits. “Safer or costlier” also conceals the opposite risk direction already present in S12 and newly confirmed in S34. “Two profiles would build that mechanism” is a design inference, not an observed consequence of offering two optional presentation styles.

**Proof:** [S11, 2021 paper, Tables 2–3](https://epflicht.ulb.uni-bonn.de/download/pdf/698689) compares recorded German bank meetings with controls, not randomly assigned identical clients. Its reported 2 pp recommendation gap and 1.59 pp equity-share gap check out. [S12](https://ira.lib.polyu.edu.hk/bitstream/10397/110678/1/Bhattacharya_Women_Receive_Worse.pdf) finds more single-security risk for female undercover clients at financial planning firms. In [S34, §4.3/Table 6](https://www.mdpi.com/2674-1032/5/2/54), Claude recommends **less conservative** portfolios for female profiles: OR 1.44, 95% CI [1.20, 1.73]. The two other models lack a detectable gender effect under that structured design; this is not proof of equivalence or absence of bias in other tasks.

**Concrete fix:** Replace C3 with: “Controlled audits show that gender cues can change financial advice; observational bank data also show adjusted disparities. Direction and size vary across settings and models. Product inference: do not let gender select financial recommendations, and test for differences in both directions.” Add S34's direction and interval to §2.6 and its source entry. Keep the S33 retirement-wealth estimate explicitly simulated; it is not measured customer loss.

### F4 — must fix: the strongest counterargument is rebutted with a different experiment

**Place:** C5/C7, lines 29–31; §2.7 item 4 and rebuttal, lines 114, 120–121; abstract-avatar default, line 142.

**Problem:** A preference for financial content, a preference for a human-like adviser and a preference for an icon are different hypotheses. S46 cannot be said to “conflict” with all of item 4. The current treatment makes the case for one assistant appear stronger by combining favorable results and dismissing non-comparable unfavorable ones.

**Proof:** [S48](https://journals.sagepub.com/doi/10.1177/23780231241267131) includes a 634-person experiment with anonymized financial posts: it is not a clean test of identical content delivered by male/female assistant personas. [S46's full paper](https://link.springer.com/content/pdf/10.1007/s00779-024-01830-8.pdf) studies 1,064 Austrian users, ages 18–65, in a German-language desktop banking experiment. Overall 67.8% selected an abstract icon, but selection depended strongly on the starting default (81.9% versus 53.5%). It did not test voices, names or two content profiles. [S45's abstract](https://doi.org/10.1002/mar.21480) reports five studies totaling over 3,000 participants, so “small” must distinguish effect size from sample size. [S49](https://faculty.wharton.upenn.edu/wp-content/uploads/2014/12/Escaping-the-crosshairs_3.pdf) distinguishes identity-defining messages that backfire from identity-referencing messages that can help; it does not establish a blanket penalty for identity targeting.

**Concrete fix:** Replace the rebuttal with: “These studies test different choices and do not settle the one-versus-two comparison. Banking-avatar evidence supports testing an abstract default; content and persona evidence supports offering and testing user-selected alternatives. Neither establishes that gender should select the financial advice.” Label a neutral name/voice as an untested product choice, not a finding of S46. Replace the S49 sentence with its defining-versus-referencing distinction. Keep the main recommendation, but remove the claimed experimental contradiction.

### F5 — should fix: a neutral retirement default needs a longevity policy

**Place:** C4, line 28; §§2.4 and 2.7, lines 87, 111, 118; §2.8 defaults.

**Problem:** Career history, dependants and planned retirement can be asked directly; eventual lifespan cannot. Saying that all relevant life circumstances can simply be asked leaves the hardest structural argument for different profiles unanswered. A single unexamined planning horizon could systematically underprovide for longer-lived users even with identical treatment.

**Proof:** [S17's OECD chapter](https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/gender-pension-gap_90ed13b5.html) supports different expected retirement durations and pension outcomes. It does not establish that one average horizon is adequate for everyone. C1's small psychological effects do not rebut this actuarial issue.

**Concrete fix:** Add a labelled product inference: “Retirement planning must show its lifespan assumptions and test a longer-life scenario for every user. Ask about retirement plans and resources, show a range rather than pretending to know an individual's death age, and validate the common default against the launch market's longevity distribution.” Explain that this is the proposed response to the strongest structural case for two profiles, with outcome testing still required. It does not require collecting gender at onboarding.

### F6 — should fix: optional inputs and an editable risk profile need an advice boundary

**Place:** §2.1 product meaning; §2.8 lines 132–133 and 146.

**Problem:** “Goals, horizon and life circumstances: optional” is too broad for a product expected to plan and execute financial actions. Risk tolerance is not capacity to absorb loss. A user-editable risk label or a small trial step must not substitute for necessary information before a personalized investment recommendation.

**Proof:** [S58, ESMA suitability guidelines, paragraphs 12–14](https://www.esma.europa.eu/sites/default/files/2023-04/ESMA35-43-3172_Guidelines_on_certain_aspects_of_the_MiFID_II_suitability_requirements.pdf) require relevant knowledge/experience, financial situation including capacity for loss, and objectives including tolerance. In that regulated scope, insufficient information prevents an investment recommendation. The launch market is unknown, so this is a conditional boundary, not a claim that the whole app falls under MiFID.

**Concrete fix:** “Inputs are optional for general education; collect the information required for the specific personalized recommendation or action before offering it. Assess willingness to take risk separately from capacity for loss, liquidity needs and horizon. Users can correct inputs; recompute the assessment rather than letting a chosen label override suitability.” Keep this short and explicitly conditional on feature and market.

### F7 — should fix: an observed bias is not an acceptable release threshold

**Place:** §2.9 item 1, line 153; S31 and §2.6 line 99.

**Problem:** “Set your tolerance below” the literature's 1.8 pp gap provides no justification for the chosen tolerance, power or treatment of opposite effects. A small pooled average can hide large changes for particular profiles. The cited abstract also now differs from an accessible author version.

**Proof:** [S31's cited RePEc record](https://ideas.repec.org/p/cpr/ceprdp/21323.html) does say 33 models and 1.8 pp: this was not a transcription error. The [author's July 2026 paper](https://www.foltyn.net/research/FO_LLM_gender_bias.pdf) reports 35 models and 1.7 pp and explains repeated stochastic queries and power considerations. Neither number is an acceptable-bias standard. S34's opposite direction reinforces the need to inspect model/profile-specific results, not just an average.

**Concrete fix:** Delete the “below 1.8 pp” rule. Replace with: “Before testing, define economically meaningful limits for unexplained differences in risk, cost and access; use repeated paired runs and uncertainty intervals, report results by model and profile, and block release for material unexplained differences. Do not infer equivalence from a non-significant result.” Cite and date the full S31 version, or explicitly retain the older one; do not mix their sample counts and estimates.

## Strongest challenge to the recommendation

The strongest case for two profiles is **reduced friction under incomplete information**, not two distinct psychological types: a women-focused entry experience could address financial confidence, different content interests and structural retirement needs before a user completes a long questionnaire. An apparently neutral default can embody the needs of the majority group. Relevant evidence includes S14/S16, S17, S19 and S48; it does not prove that two binary profiles beat one adaptive assistant.

The draft addresses targeted onboarding and voluntary styles in Level 1, and names several structural arguments in §2.7. It only partly answers this challenge: the avatar rebuttal is non-responsive (F4), and longevity assumptions remain unspecified (F5). A decisive product test would compare the same advice engine with (a) neutral onboarding and direct needs choices and (b) optional targeted onboarding/content, measuring comprehension, task completion, goal progress and appropriate recommendations. Keep user choice and financial suitability constant. This test proposal is reviewer inference, not an existing research result.

Source selection is broad enough to include contrary evidence, but treatment is asymmetric: broad psychology is used to dismiss finance segmentation, while banking-avatar evidence is allowed to dismiss content evidence. Old Western samples and industry surveys are usually labelled appropriately in Level 3; Level 1 needs to preserve those limits. Nothing found justifies a blanket claim that modern men and women have identical needs, or that a female-oriented presentation necessarily produces discriminatory advice.

## Source and link audit

Every Level 1 source was attempted and its accessible text inspected; **S53 is the unresolved content exception**. “Full” below means the full text was accessible and the relevant passages were checked, not that every page was read. “Abstract/summary” means that the deeper methods and numbers were not independently validated. The priority sources named in the assignment are identified explicitly.

All 59 IDs are defined once. Expanding ranges such as S45–S48, every ID cited before Level 3 exists there and every Level 3 ID is cited before it. There are no dangling IDs or unused records. All 64 unique literal URLs were requested. The initial direct HTTP pass produced 20 forbidden responses, one timeout and two nominal-success challenge pages; alternative browser retrievals, publisher pages or author copies recovered most. Access blocks are **not** evidence of broken references. No URL was confirmed to identify a different work. Complete end-to-end access could not be certified for every original URL.

| Source | Independently checked access and result |
|---|---|
| S1 | Full APA PDF: 46 meta-analyses and 30% + 48% = 78% confirmed; broad psychology, not finance. |
| S2 | [PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/25581005/): 106 syntheses, d=0.21 and 46%/39% confirmed; original DOI access blocked. |
| S3 | [Author-hosted full paper](https://www.sas.rochester.edu/psy/people/faculty/reis_harry/assets/pdf/CarothersReis_2012.pdf): dimensional rather than two-category psychological structure confirmed; no direct finance test. |
| **S4 — priority** | Full author-posted PDF linked in F1: 150 studies, 322 effects and weighted d=0.13, CI [0.12, 0.14], confirmed directly. The draft's secondary quotation is accurate. |
| S5 | AEA abstract opened: robust-risk-difference interpretation confirmed; no pooled effect supplied there. |
| S6 | Full IZA paper and journal abstract: small lottery-task gap and larger investment-task gap confirmed. Counts vary with included/excluded studies; did not treat the draft's approximate sample count as a demonstrated error. |
| S7 | Full working paper: effect-size and overlap discussion checked. The draft fairly notes its advocacy and inconsistent 24/28 article counts. |
| S8 | Full working paper, Table S1: coefficients confirmed, interpretation needs correction (F1). |
| S9 | Publisher abstract plus S7's reanalysis: risk-survey finding matches; the d values remain secondary estimates, correctly identified as such in the source entry. |
| S10 | DOI blocked; indexed university-hosted paper abstract checked: 35,000 households, 45% more trading and 2.65/1.72 annual return deductions agree. Full-text retrieval was not completed; detailed methods not verified. |
| **S11 — priority** | Full 2021 version, Tables 2–3: approximately 27,000 meetings, 2 pp, 1.59 pp and 3 pp agree. Observational identification needs qualification in C3 (F3). ZEW publication record confirms a 2025 published version; its tables were not substituted for the cited version. |
| S12 | Full repository paper: 463 visits/65 firms; 23.3 pp at financial planning firms and the riskier direction confirmed. |
| S13 | Full PDF, abstract checked: four Italian funds, 8 pp observed gap, 22 pp experimental gap and approximately 60% later shrinkage agree. |
| S14 | [Full published author-repository copy](https://pure.rug.nl/ws/portalfiles/portal/1422560989/bucher-koenen-et-al-2024-fearless-woman-financial-literacy-confidence-and-stock-market-participation.pdf): 1,532 Dutch respondents and 58.1/29.4 to 74.9/60.1 percentages confirmed. The later published version exists; the draft clearly identifies its 2021 source. |
| S15 | Full report: global literacy rates 35% men/30% women confirmed. |
| S16 | Full FINRA report: quiz comparisons and demographic descriptive framework checked; cannot support the cross-outcome ranking (F2). |
| S17 | Full OECD chapter: 23% pension gap, roughly four more retirement years and almost six fewer expected career years confirmed. Rounded inputs should not be treated as precise individual forecasts. |
| S18 | World Bank release opened: 77%/81% account ownership confirmed. The separate 12 pp Sub-Saharan blog figure lacks its own link in this record and was not independently verified. |
| S19 | Full industry article: affluent-US sample and 15 pp comfort gap confirmed; underlying proprietary data not available. |
| S20 | Full Pew article: 5,119 US adults and the 50/47, 27/20, 29/17 comparisons confirmed. |
| S21 | Full Pew section: general-public versus expert distinction confirmed. |
| **S22 — priority** | Full HBS institutional update: 76 sources, over 300,000 people, 47.8/39.3 adoption and recent approximately 16% relative gap confirmed. Underlying updated paper could not be opened. The pooled rates imply a different relative gap from the recent-period figure; the draft correctly treats them as different summaries. |
| S23 | Full arXiv PDF: UK 2023–24 survey, approximately 9,172 respondents, weekly use 20.9/15.5 and gender-specific predictive association confirmed; not a causal intervention. |
| S24 | Full Springer text: 30,994 respondents/35 countries, doctor probabilities 49.3/34.8 and reported OR range agree. No financial delegation role was studied. |
| S25 | Full publisher article retrieved directly: 18,904 respondents and OR 0.66/2.20 agree; income result contradicts C2's universal ranking (F2). |
| S26 | Full BIS paper: 27,103 digitally active respondents in 28 economies; cited rates refer to entrants. Scope correction needed (F2). |
| S27 | Full PLoS paper: 214 respondents from an Italian university environment; no significant gender moderation in the tested acceptance relationships. This is narrower than proving equal uptake. |
| S28 | Full arXiv PDF: 489 retained participants and $0.10 payment confirmed. Trust declined with disparate impact; the significant post-hoc contrast was control versus extreme bias. Do not generalize it to any tiny disparity. |
| S29 | Full BIS paper, updated version: 1,300 initial survey participants; headline sharing and 14.7 pp figures agree. The explanatory-variable description needs correction (F2). |
| S30 | Full BIS bulletin: 1,361 respondents and 32% women's pandemic-related reluctance confirmed. Descriptive US evidence. |
| **S31 — priority** | Original abstract: 33 models/1.8 pp confirmed. Full July author paper: 35 models/1.7 pp; update or version explicitly and remove unsupported threshold (F7). |
| S32 | Full institute PDF: finance prompts with implied occupational gender and patronising/simplified response findings confirmed at the reported-result level; no independent rerun. |
| **S33 — priority** | Stanford summary plus [full March author paper](https://tahachoukhmane.com/wp-content/uploads/2026/03/CdSLA-2026-AI-Financial-Advice.pdf): 1,000 US Prolific participants; demographic representation is not a probability sample. The 4–5% retirement result is a calibrated simulation combining demand and supply, not observed wealth loss or a gender-only causal effect. The draft already calls it a simulation. Author discussion leaves the normative meaning of supply differences partly unresolved. Later arXiv record also opened; versions should remain explicit. |
| **S34 — priority** | Full publisher text: three models, 1,000 profiles repeated five times per model; gender direction, OR and CI verified. Material omission corrected in F3. |
| S35 | Full arXiv HTML: 1,720 synthetic profiles/10 countries and model-dependent gender tendencies confirmed. |
| S36 | arXiv abstract: four-model linguistic-style result confirmed; complete effect estimates and conference status not independently verified. |
| S37 | arXiv abstract: 13 models/16 languages and gender-related persuasive-language differences confirmed; no finance transfer established. |
| S38 | arXiv abstract: pilot, subtle prompt differences and no consistent correctness effect match the draft. |
| S39 | arXiv abstract: quantitative anchors can mitigate disparities, whereas qualitative detail has inconsistent effects. “Richer information” should not be interpreted as any additional prose being protective. |
| S40 | arXiv abstract: 70 hypothetical decision scenarios and prompt mitigation checked; no guarantee for another deployed model. |
| S41 | Full arXiv HTML: paired-name method and low harmful-stereotype rates checked, with the GPT-3.5 exception and task dependence. These are not financial-advice fairness rates. |
| S42 | Publisher abstract: talkativeness d=0.14, assertiveness 0.09, affiliation 0.12 confirmed. Moderators and sometimes reversed directions discourage calling transfer to app dialogue “settled.” |
| S43 | Publisher abstract: 29 studies/39 samples/3,502 participants, tentative-language d=0.23 confirmed. |
| S44 | Publisher abstract: minimal gender cues and stereotyping in the computer experiment confirmed; full methods not opened. |
| **S45 — priority** | Publisher abstract: five online studies, over 3,000 participants, four preregistered, female-chatbot humanity and health-context acceptance confirmed. Full effects not accessible; not evidence for finance tone preferences. |
| **S46 — priority** | Full Springer PDF: sample, country, desktop task, 67.8% abstract preference, strong default dependence and no intention difference in the initial avatar experiment checked. Misused as a cross-study refutation (F4). |
| **S47 — priority** | [Publisher abstract](https://www.emerald.com/insight/content/doi/10.1108/APJML-09-2023-0939/full/html): experiments N=223 and N=206, male human-like adviser preference and neutrality-message trust result confirmed. Full methods/effect sizes remained inaccessible. |
| **S48 — priority** | Full SAGE paper: 621 posts/40 creators, survey experiments including N=180 and N=634, explicit versus implicit preferences and anonymized content checked. Misclassified as persona evidence (F4). |
| S49 | Full author PDF: identity-defining versus identity-referencing distinction confirmed; one-sided use needs qualification (F4). |
| S50 | Full trade-news article: Ellevest's 2025 automated-investing exit confirmed. No causal evidence against gender-targeted products; draft correctly labels it an anecdote. |
| S51 | Directive text retrieved directly: goods/services scope, advertising exclusion and Article 4(5) justification exception checked. It is not a blanket ban on all targeted content. |
| S52 | Full Court of Justice release: Test-Achats ruling and 21 December 2012 date confirmed. |
| **S53** | Original EIOPA URL returned a PDF over HTTP, but readable text could not be recovered through the research tool. Content not independently verified; do not label the URL broken. S52 independently supports the central insurance-date claim. |
| S54 | Current eCFR text opened: credit discrimination restriction and sex-information rules checked, including exceptions. No general ban on asking gender in every non-credit app. |
| S55 | Statutory section opened: service discrimination provision confirmed. The Equality Act provision's territorial scope is Great Britain, not all UK jurisdictions; the source entry correctly says GB. |
| S56 | Article 22 text opened on the labelled unofficial GDPR mirror; automated significant-decision scope checked, not every privacy claim or local implementation. |
| S57 | Annex III opened on the labelled unofficial AI Act mirror: creditworthiness and life/health-insurance risk/pricing categories checked; not all finance assistants. |
| S58 | Full ESMA guidelines: automated suitability and required client information checked (F6). |
| S59 | Full New York DFS release: approximately 400,000 applicants and no unlawful discrimination finding confirmed. |

## Recomputed calculations

For two normal distributions with equal variance, overlap is `2 × Φ(−abs(d)/2)` and the probability that a random member of the higher-mean group exceeds a random member of the other is `Φ(d/√2)`. These are reviewer recomputations of the writer's stated assumptions, not empirical overlap measurements.

| d | Overlap | Random-pair probability |
|---:|---:|---:|
| 0.13 | 94.82% | 53.66% |
| 0.15 | 94.02% | 54.22% |
| 0.17 | 93.23% | 54.78% |
| 0.23 | 90.84% | 56.46% |
| 0.40 | 84.15% | 61.14% |
| 0.50 | 80.26% | 63.82% |

The draft's 94%, 93–95%, 54–55/100 and 91% roundings are correct, and they are labelled as the writer's calculations. F1 concerns their inputs and generalization. S14's gaps recompute to 28.7 and 14.8 pp, correctly rounded to 29 and 15. S16's 4.0−2.3=1.7 versus 3.6−2.9=0.7 comparison is arithmetically correct. None of these computations establishes causality.

## Length, clarity and remaining limits

Level 1 contains approximately **534 whitespace-delimited words**, Level 2 **2,089**, and Level 3 **4,639**. The pyramid structure, source IDs, term definitions and plain product implications are clear. Level 1 stands alone for the decision and explicitly says the evidence is adjacent; it does not stand alone reliably for C1–C3 until F1–F3 are fixed. Its confidence labels should follow the revised claims.

The Markdown has no page size, typography or rendered pagination. One page for Level 1 and three to four for Level 2 cannot be certified from word count; 2,089 words plus headings may exceed four comfortably readable pages. No layout-only finding is raised without a specified page format.

No code, data reanalysis, paid-access retrieval, local-market legal opinion or production product test was performed. The original papers behind S22 and S47, S53's readable content, S10's full methods, and abstract-only ledger entries remain access or depth limits; the cited lower-access evidence must not silently become “fully verified.” The exact model deployment variant was not exposed to this worker; model identification available in the session is **GPT-6 / Codex**.
