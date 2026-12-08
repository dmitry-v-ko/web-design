# Motivation review 3

Date: 2026-12-07. Independent review of PR #2, branch `research/finance-assistant-gender`, head `35a439a3b0f7c955178700fbd9bd88ac27bfd4cf`.

What this change does: It tests whether men want an AI assistant for achievement and women for safety. It keeps one assistant and proposes benefit-and-risk presentation, reversible first tasks and a framing-order experiment.

**Verdict: FIX FIRST — findings 1–5.** The product direction is reasonable as a hypothesis. The scientific answer overstates both the rejection of achievement differences and the replacement explanation based on certain benefits and experience. Most quoted numbers and the overlap arithmetic are correct; the main failures are interpretation and omitted evidence.

Scope: Level 1 motivation block, section 2.1B, C10, test 6 in 2.9, S85–S96, and the Russian summary. I read the repository instructions, checked `_input` first, read the target commit and surrounding sections, opened sources independently, and recalculated the effect sizes. No reviewed document was changed. Line numbers below refer to this head; `pyramid` and `summary` mean the current English document and Russian summary in this directory.

## Must fix

### 1. The headline turns mixed, indirect evidence into a categorical answer

Locations: pyramid:46–56, 71, 171, 178–183; summary:40–46.

**What this is:** C10 says there is no promotion gap, and the text says men do not lean more toward achievement in motivation measures.

**Problem:** S85 itself reports a smaller promotion difference in European samples. S86's null result is one sample, not proof of equivalence everywhere. Its authors also warn that scalar measurement invariance was uncertain: the scale may not support clean comparisons of group means. That warning is absent from the revision. [S85 abstract](https://doi.org/10.1111/bjop.12688), [S86 results and limitations](https://link.springer.com/article/10.1186/s40359-017-0207-y).

The omitted student evidence can be opened. A convenience survey of 974 students reports that male chatbot users more often cited reducing study time (52% versus 31.8%, p=.001, V=.174) and improving academic performance (49.6% versus 26.9%, V=.201, reported significant). This is direct evidence about assistant-use motives, although it is narrow, self-reported and cannot establish a general sex difference or a finance result. It belongs in the assessment, not just the search limitations. [Study, section 3.2](https://link.springer.com/article/10.1007/s10639-025-13650-1).

**Fix:** Say the proposed division is not established for finance assistants; general prevention differences are small, promotion findings vary, and some direct student evidence supports achievement-related motives. Replace categorical null claims throughout both languages and C10. Add the measurement warning.

**If skipped:** Readers may mistake a null result and proxy measures for a tested absence of achievement differences. General prevention focus is not itself evidence that women want AI specifically to avoid problems.

### 2. “Women need the benefit to be certain” exceeds the experiment

Locations: pyramid:54, 56, 71, 191, 201; summary:48, 52.

**What this is:** A workplace vignette is used to explain individual adoption of a financial assistant.

**Problem:** S88 varies the probability of net employment gains from company AI adoption. Its outcome is support for that company decision, not personal assistant use. At certainty the estimated support remains 3.40 for women and 3.53 for men; the difference is nonsignificant, not demonstrated absent. The source also examines unequal exposure to employment risks, which the revision drops from its central explanation. [S88, Figures 2–4 and discussion](https://doi.org/10.1093/pnasnexus/pgaf399).

**Fix:** Describe the narrower experimental finding and preserve its context. Replace “need,” “disappears” and “mostly about” with a provisional association or candidate mechanism. Keep actual risk exposure alongside beliefs, and label transfer to this product as untested.

**If skipped:** A product team may treat justified concern about consequences as a confidence problem solved by reassurance. Even though the paper uses strong interpretive wording, the review should not generalize it further.

### 3. Important direct evidence contradicts the proposed replacement story

Locations: pyramid:56, 71, 189–201; summary:52–54; search limitations and S22/S96.

**What this is:** The revision presents expected/certain benefit, knowledge and trust as the main alternative to achievement versus safety.

**Problem:** Humlum and Vestergaard's Danish study includes 17,907 register-linked respondents. Women were about 16 percentage points less likely to use ChatGPT within occupations, but average expected time savings were similar. Women more often reported needing training; men more often cited employer restrictions and confidentiality. An information experiment changed beliefs but did not change actual use over the next two weeks. Uncertainty about benefits did explain some of the gap, but adjustment only reduced the residual gap from 11.8 to 10.4 points. This supports a plural explanation, not “mostly” uncertain payoff. [PNAS paper, sections 4.3–4.4](https://knowledge.uchicago.edu/record/14367/files/humlum-vestergaard-2024-the-unequal-adoption-of-chatgpt-exacerbates-existing-inequalities-among-workers.pdf).

An accessible 18-study version of the HBS paper behind S22 also explicitly reports mixed benefit findings and no significant sex differences in trust in generative-AI accuracy in several studies. Its mechanisms appendix distinguishes knowledge, training, ethics, confidence, restrictions and beliefs. S96 is a summary of this evidence family, not independent corroboration. [HBS paper, mechanisms appendix](https://www.hbs.edu/ris/Publication%20Files/GenderGapsGenerativeAI%20%285%29_9a0023d1-eb7a-4466-b6d1-bc27fb11e1ad.pdf).

**Fix:** Add these contrary results and revise the synthesis to “several context-dependent differences in familiarity, confidence, use, benefits and barriers.” Describe trust separately by domain. Do not infer one dominant mechanism by comparing effect sizes from different samples and measures. The stated d=.4–.8 range also does not supply a d for confidence: S91 measures anxiety, attitudes, use and perceived knowledge.

**If skipped:** The new explanation becomes another broad gender story, despite evidence that barriers and trust depend on the task and setting.

### 4. Observational associations become claims that experience changes the gap

Locations: pyramid:56, 192, 198, 201, 208; summary:52–54.

**What this is:** “It changes with use” and “they change with exposure” are treated as findings supporting product intervention.

**Problem:** S23 uses repeated cross-sections, not the same people followed over time. The paper expressly rejects causal interpretation. Its 14%→34% comparison is for matched young adults with different societal optimism, not observed women becoming more confident after using AI. It measures societal impact, not an intervention providing safeguards. A significant association in women and a nonsignificant one in men also does not by itself establish a significant sex difference between associations. [S23 v2, methods and matched comparisons](https://arxiv.org/pdf/2601.03880v2).

**Fix:** Remove the unsupported causal sentences. Retain the descriptive findings and say reversible onboarding, demonstrations and training are testable interventions. Use “optimism about societal impact,” not “optimism about safeguards.”

**If skipped:** Product actions appear empirically proven to close a gap that the cited designs cannot show they change.

### 5. The Russian summary changes a score difference into a frequency

Locations: summary:48, 50; pyramid:54, 187; S88/S92.

**What this is:** The summary says women agree risks exceed benefits “на 11% чаще” and that perceived risk did not affect the decision.

**Problem:** The first number is a relative difference in adjusted average scores: 4.87 versus 4.38 on a 0–10 scale, approximately 11.2%, not a response frequency. The certainty experiment measures a different outcome and must not be fused with that score. [S88, Figures 1 and 4](https://doi.org/10.1093/pnasnexus/pgaf399).

S92 says the pooled risk effect was not statistically significant; that is weaker than “на решение не влиял.” Its abstract suggests greater algorithmic trust among women; pyramid:187 upgrades this to an established result. Gender was a meta-regression moderator, and the full coefficients and coding remain unavailable. [S92 abstract](https://www.emerald.com/ijbm/article/44/3/439/1303269/Drivers-of-robo-advisors-adoption-in-financial).

**Fix:** Report the score and scale; separate the two S88 outcomes. Use “статистически значимой связи не нашли” for S92 and attribute its trust interpretation as a suggestion from the abstract.

**If skipped:** The short summary communicates different evidence and stronger conclusions than the studies.

## Should fix

### 6. Use the available value estimates and qualify the trust domain

Locations: pyramid:52, 56, 183, 194, 611, 620; summary:46, 54.

**What this is:** A median across all values stands in for achievement/security, while a broad AI meta-analysis is presented near assistant evidence.

**Problem:** S87 Table 6 is accessible: achievement d=−.20 and security d=.14, with positive values meaning women higher. The median .15 is not either particular effect. S90's .42 is correctly quoted, but its appendix locates the gender d evidence in automated vehicles and a robot, not chatbots; the paper-wide list of AI types obscures this distinction. [S87 Table 6](https://citeseerx.ist.psu.edu/document?doi=06c26dfe7714ce7ebc86ab0fc36f46a629d455b7&repid=rep1&type=pdf), [S90 Table 2 and Appendix B](https://journals.sagepub.com/doi/10.1177/00187208211013988).

**Fix:** Use the per-value estimates; identify the trust evidence's actual domains and retain k=3. The appendix's separately reported d-only estimate differs from the main combined table, so do not silently substitute it.

**If skipped:** Readers may assume equal effect sizes across values and direct chatbot support for the trust estimate.

### 7. S93 needs a reliability warning before serving as contrary evidence

Locations: pyramid:187, 629.

**What this is:** A gender moderation finding is sourced to a tool summary of unread material.

**Problem:** The available paper's Table 6 does report a positive risk-to-attitude coefficient for men (.127, p=.021) and negative, nonsignificant one for women (−.130, p=.152). But the significance legend labels t=2.363 as p<.01, and the demographics total 468 while the abstract says 454 valid responses. These internal inconsistencies lower confidence; “shaped attitude more” also hides the sign reversal. [S93 full paper, Tables 1 and 6](https://pdfs.semanticscholar.org/6399/f4adca72c586496db2043e0d92493333c5e8.pdf).

**Fix:** Replace the tool-summary basis with the table and explicitly flag the inconsistencies, or omit this nonessential example. Do not treat it as robust proof of the opposite gender pattern.

**If skipped:** A shaky study gets more evidential weight than its reporting permits.

### 8. Make test 6 distinguish user benefit from persuasion

Locations: pyramid:180, 203, 207–209, 313; summary:56–63.

**What this is:** The proposed test compares presentation orders and user choice, measuring understanding, regret and uptake.

**Problem:** S95 tests product/account cues and motivational priming; it does not establish that changing information order helps decisions or that first clicks reveal a stable preference. High distribution overlap alone also cannot prove a personalization policy has no benefit. Both inferences need direct evaluation. [S95 abstract](https://business.columbia.edu/faculty/research/promotion-and-prevention-across-mental-accounts-how-financial-products-dictate).

**Fix:** Keep identical advice, costs and risk content across randomized arms. Make understanding and suitable decision quality primary; uptake alone is not success. Predefine harm/regret checks and test the treatment-by-gender interaction rather than comparing separate significance labels. For a preference-matching claim, record preference before allocation. Remove automatic inference from first clicks until validated. Describe one assistant as the current evidence-informed default, not a theorem from overlap.

**If skipped:** A persuasive presentation could look successful without improving decisions, and position effects could be mistaken for preferences.

## Numeric and source checks

| Source/check | Independent result |
|---|---|
| S85 | Publisher abstract opened. Prevention consistency and the smaller Europe-only promotion result match. Full tables not obtained. |
| S86 | Full text opened. N=1,024 and the quoted d/CI values match the paper, including its slightly asymmetric promotion estimate/CI. Measurement caveat is finding 1. |
| S87 | Full paper opened via CiteSeerX. Sample totals and median/maximum match; per-value results are available (finding 6). |
| S88 | Full publisher PDF text opened via indexed Silverchair copy. The cited 30% scenario means and confidence intervals match. Interpretation and units require findings 2 and 5. |
| [S89](https://citeseerx.ist.psu.edu/document?doi=01998624d822c9609c906959a30bcd0c06fd068f&repid=rep1&type=pdf) | Full paper opened via CiteSeerX. Table 3 confirms .59/.34, .10/.31 and .02/.27 (men/women), with significant interaction tests. N=355 and five months match. It measures attitude, norms and control, not a direct achievement/safety contrast. |
| S90 | Full publisher text and appendix opened. Main table confirms d=.42, CI .17–.67, k=3, and the text specifies men higher. Domain caveat in finding 6. |
| S91 | Full article, Tables 1 and 3 opened. Using 160 men and 175 women, pooled-SD d magnitudes are anxiety .4141, attitudes .5723, prior use .6079, perceived knowledge .7769. Rounded .41/.57/.61/.78 are correct. Perceived knowledge is not an objective skill test. |
| S92 | Publisher abstract and Crossref deposited abstract opened. Counts and main abstract claims match, with the qualifications in finding 5. Full moderator tables remain unverified. |
| S93 | Full paper copy opened. The cited general direction is traceable but reporting quality is weak (finding 7). |
| [S94](https://pubmed.ncbi.nlm.nih.gov/19883140/) | PubMed abstract opened. 47 inventories, 503,188 respondents and things–people d=.93 match. Vocational interest is not evidence for finance-assistant behavior. |
| S95 | Columbia author page/abstract opened. Four experiments and over 800 adults match. No gender-specific or framing-order result was verified. |
| [S96](https://newsroom.haas.berkeley.edu/magazine/fall-2025/ais-gender-gap/) | Full Haas article opened. The quoted 18-study/about-143,000/20%-less summary and reported familiarity, confidence and ethical concerns match. It overlaps S22. |
| [S20](https://www.pewresearch.org/internet/2026/06/17/the-gender-gap-in-ai/) | Pew page opened. Productivity 35/25, personal positive impact 29/17, negative 27/33, confidence 22/15 and familiarity 55/41 match. The same source reports no significant overall chatbot-use gap and identical ChatGPT use (44/44), which limits a general claim of a large use gap. |
| S23 | Current v2 full PDF opened. The quoted adoption and young-adult matched-comparison numbers match; causal and construct limitations are finding 4. |

For S91 I recalculated `d=(mean_m-mean_w)/sqrt(((160-1)*sd_m²+(175-1)*sd_w²)/(160+175-2))`. Signs are women higher for anxiety, men higher for the other three outcomes. [S91 table](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1559457/full).

For equal-variance normal distributions, overlap is `2*Φ(-abs(d)/2)` and random opposite-sex pair ranking error is `Φ(-abs(d)/sqrt(2))`. Recalculated with Python's standard-library normal CDF:

| d | Overlap | Pair ranking error |
|---|---:|---:|
| .15 | 94.02% | 45.78% |
| .29 | 88.47% | 41.88% |
| .40 | 84.15% | 38.86% |
| .78 | 69.65% | 29.06% |
| .93 | 64.19% | 25.54% |

Thus the revision's rounded conversions are numerically correct. They are model-based illustrations, not observed classification results. The Russian d=.78 sentence should explicitly retain the random-pair meaning and equal-normal assumptions; it is not a general individual misclassification rate.

## Answer supported after corrections

The evidence does not establish the proposed achievement/safety split for a finance assistant. Small average prevention differences provide indirect support for one part; achievement-related findings are mixed and sometimes positive. Among candidate differences relevant to adoption, familiarity, confidence and practical barriers deserve attention, but no reviewed synthesis establishes one dominant mechanism. Some of these differences are statistically significant in particular studies; practical value for this product is untested. The large vocational things–people effect is correctly identified as unvalidated for assistants.

One assistant with individual choices remains a defensible product default. Balanced disclosure, verifiable benefits and reversible onboarding remain sensible experiments. Their validity does not require asserting that women need certainty or men primarily seek achievement.

## Access limits and remaining work

The source checks were a targeted narrative audit, not a systematic review or raw-data replication. I did not obtain full S85 or S92 tables, full S94/S95 papers, S88's supplementary regression tables, or the latest 76-source S22 update. I did open an earlier full 18-study HBS paper, so “the Harvard working paper could not be opened” is no longer an adequate blanket access statement. I did not independently reconstruct all pooled meta-analytic estimates or verify overlap among every underlying sample; S22/S96 share evidence, and the Danish study is included in the opened HBS version.

The Colombian dental-clinic paper reports no demographic association with regulatory focus, but this targeted check did not establish that it is the exact omitted Colombian study; it is not used as a blocking finding. [Opened paper](https://revistas.usantotomas.edu.co/index.php/diversitas/article/view/2834). I did not review legal sections or the entire earlier research document again, and did not run application tests for this documentation-only review.

**Verdict: fix 1–5 first; address 6–8 before treating the synthesis or proposed experiment as settled.** No merge, commit or push performed. Remaining risk: broad sex-based interpretations can survive in the short summary unless both languages and C10 are corrected together.
