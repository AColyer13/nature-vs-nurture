# Findings log

## Cycle 1

### Verified Facts & Numbers

Question 1 asked for the Polderman et al. 2015 sample and the all-trait and domain heritabilities. The paper and its Supplementary Table 16 were read.

The meta-analysis covers 2,748 publications (1958–2012), 17,804 traits, and 14,558,903 partly dependent twin pairs. The all-trait random-effects estimates are rMZ = 0.636, rDZ = 0.339, reported h² = 0.488 (abstract: 49%), and reported c² = 0.174. Falconer’s formula applied to the same correlations gives h² = 0.593 and c² = 0.042. The authors attribute about 10 percentage points of that gap to per-study ACE/ADE model choice.

Domain reported heritabilities that the main text and the table share: ophthalmological 0.712, ear/nose/throat 0.637, dermatological 0.604, skeletal 0.591. Cognitive-domain h² is 0.468 and c² is 0.177. Sixty-nine percent of 5,185 traits with both correlations fit 2 × rDZ = rMZ.

The standard errors are too small if taken at face value: the methods say overlapping samples were treated as independent.

### Disproven Ideas / Dead Ends

The sentence “every trait is 49% heritable” does not survive the table. Domain h² runs from 0.149 to 0.712.

The main text says the lowest domains are environment (h² = 0.290), reproduction (0.313), and social values (0.313). Supplementary Table 16 also lists cell-domain h² = 0.149. Those two statements are logged as contested. The ranking in the prose is not the ranking in the table.

An adversarial search (Dalmaijer 2020, bioRxiv) simulates bias from an unequal-environments assumption. It does not reanalyze these 2,748 studies and does not replace 0.488, so that counter-claim is dropped.

### Next Open Hypothesis

Question 2: In Bouchard, Lykken, McGue, Segal, and Tellegen 1990, what sample sizes and intraclass correlations, or stated heritabilities, does the Minnesota Study of Twins Reared Apart report for IQ and for personality, occupational interests, and social attitudes in monozygotic twins reared apart, and how do those figures compare with monozygotic twins reared together in the same paper?

## Cycle 2

### Verified Facts & Numbers

Question 2 asked what the 1990 Minnesota Study of Twins Reared Apart paper reports for MZA twins, and how those figures compare with MZT twins in the same paper.

The article uses the first 56 MZA sets. Mean age was 41.0 years. Mean time together before separation was 5.1 months, with a range up to 48.7 months. Mean WAIS IQ was 108.1 (range 79–133). The DZA sample of 30 sets is mentioned and then set aside.

IQ intraclass correlations in Table 2 are 0.69 for the WAIS (48 pairs), 0.78 for the Raven/Mill-Hill composite (42 pairs), and 0.78 for the first principal component (43 pairs). The multiple-test mean is 0.75. The authors translate the MZA IQ correlations into “approximately 70%” genetic variance, and later also say “two-thirds,” under the assumption that shared rearing does not explain the correlation. The largest single placement variable they measured accounts for 0.032 of the WAIS correlation. Total contact time correlates −0.14 with the absolute WAIS difference.

Personality, interests, and attitudes are close for MZA and MZT in Table 4: MPQ 0.50 versus 0.49, CPI 0.48 versus 0.49, religiosity 0.49 versus 0.51, traditionalism 0.53 versus 0.50. Occupational-interest MZA correlations are 0.39 to 0.43. The SCII reared-together comparison is based on 116 studies, not 116 pairs. WAIS is not in that pattern: 0.69 for MZA versus 0.88 for MZT, and those MZT numbers are from Tambs, Sundet, and Magnus (1984).

### Disproven Ideas / Dead Ends

“MZA twins match MZT twins on IQ in this paper” does not survive Table 4. The abstract’s “about as similar” sentence is about personality, interests, and attitudes.

The claim that later full-sample MZA and DZA WAIS correlations are 0.62 and 0.50 is dropped. Those numbers are traced to Segal’s 2012 book, not to a results table opened here. Bouchard’s 2023 reply says the DZA pairs were omitted because the sample was small. It does not print the DZA IQ correlations.

### Next Open Hypothesis

Question 3: What are Turkheimer’s three laws, verbatim, as printed in the 2000 Current Directions paper, and which trait domains in Polderman et al. 2015 fail the additive-genetics-only pattern or show a shared-environment component large enough to qualify the second law?

## Cycle 3

### Verified Facts & Numbers

Question 3 asked for the verbatim three laws and for Polderman domains that qualify them.

The 2000 wording is: all human behavioral traits are heritable; the effect of being raised in the same family is smaller than the effect of genes; a substantial portion of the variation in complex human behavioral traits is not accounted for by the effects of genes or families. Turkheimer says he is not defending the laws against exceptions, and he glosses the unexplained sibling difference as around 50 percent.

Polderman et al. 2015 does not zero out heritability. It does qualify a universal second law. Reported shared environment exceeds heritability for the cell domain (0.674 versus 0.149) and is tied with it for reproduction (0.320 versus 0.313). Only three of 28 domains have a majority of studies off the additive-only pattern: activities (35 percent consistent), reproduction (44 percent), and dermatological (45 percent). Personality is the behavioral match for the third law’s “around 50 percent”: temperament and personality rMZ is 0.470, so about 53 percent is not shared by identical twins. The all-trait rMZ of 0.636 leaves only about 36 percent.

### Disproven Ideas / Dead Ends

The claim that a later paper withdrew one of the three laws is dropped. Chabris, Lee, Cesarini, Benjamin, and Laibson (2015) reprint the laws and say they were still an accurate broad-brush summary fourteen years later. They add a fourth law. They do not replace the 2000 sentences.

### Next Open Hypothesis

Question 4: What SNP heritability and out-of-sample polygenic-score incremental R² do Lee et al. 2018 report for educational attainment and Savage et al. 2018 report for intelligence, and how large is the numerical gap between those SNP figures and the twin-study heritability of cognitive traits in Polderman et al. 2015?

## Cycle 4

### Verified Facts & Numbers

Question 4 asked for SNP heritability and out-of-sample polygenic R², and for the gap versus Polderman’s cognitive twin heritability.

Lee et al. 2018 studied years of schooling in 1,131,881 European-descent individuals and found 1,271 lead SNPs. Across 48 cohorts with non-negative estimates, the sample-size-weighted mean SNP heritability of EduYears is 0.147 (SE 0.009). The LDpred score’s incremental R² is 12.7 percent in Add Health and 10.6 percent in HRS, a weighted mean of 11.4 percent. Multi-trait scores are described as explaining 11–13 percent of educational attainment and 7–10 percent of cognitive performance. In the Wisconsin Longitudinal Study the multi-trait cognitive score reaches 9.7 percent.

Savage et al. 2018 report SNP heritability of intelligence of 0.19 (SE 0.01) in 269,867 people, and polygenic prediction of up to 5.2 percent in four independent samples.

Polderman’s cognitive-domain twin h² is 0.468. That is 0.278 above Savage’s SNP heritability and 0.321 above Lee’s mean EduYears SNP heritability. The second comparison mixes phenotypes.

### Disproven Ideas / Dead Ends

The scores do not recover twin heritability. Lee also reports that within-family effects are about 40 percent smaller than the GWAS effects, and that the same EduYears score explains 1.6 percent of the variance in an African-American HRS subsample. The authors say the score should not be read as a pure genetic endowment.

### Next Open Hypothesis

Question 5: In Herrmann, Call, Hernández-Lloreda, Hare, and Tomasello 2007, what were the sample sizes of children, chimpanzees, and orangutans, and what percent-correct scores and statistical contrasts does the paper report for the physical-cognition domain versus the social-cognition domain?

## Cycle 5

### Verified Facts & Numbers

Question 5 asked for the 2007 sample sizes and the physical versus social scores.

The battery was given to 106 chimpanzees, 32 orangutans, and 105 children aged 2.5 years. On physical tasks, children and chimpanzees were both correct on about 68 percent of trials and orangutans on about 59 percent. Children and chimpanzees did not differ; both beat orangutans. The physical-domain effect size is partial eta-squared 0.14.

On social tasks, Table 2 gives 0.74, 0.36, and 0.33. The social-domain ANOVA is F(2,237) = 311.224, partial eta-squared 0.72. Children beat both apes; the apes did not differ. Social learning is the extreme row: 0.86 versus 0.10 versus 0.07. Tool use reverses it: chimpanzees 0.74, orangutans 0.38, children 0.23.

### Disproven Ideas / Dead Ends

“Children beat chimpanzees on every physical task” is false on this table. The authors also say the child advantage on non-tool causality tasks leaves open a broader “hidden causes” account, not only a social-cognition account. A search for a later retest did not produce an opened primary paper that replaces these three percentages.

### Next Open Hypothesis

Question 6: In Turkheimer, Haley, Waldron, D’Onofrio, and Gottesman 2003, what were the sample and the modeled full-scale IQ heritability and shared-environment shares at the low and high ends of socioeconomic status, and do later primary multi-cohort studies reproduce an interaction of that magnitude?

## Cycle 6

### Verified Facts & Numbers

Question 6 asked for the 2003 socioeconomic interaction and whether later multi-cohort work reproduces its magnitude.

The sample is 319 seven-year-old pairs (114 monozygotic, 205 dizygotic). In the continuous model, full-scale IQ heritability is essentially zero at the poorest end and shared environment is almost 60 percent; at the richest end, almost all modeled variance is genetic. The median split is milder: low SES h² = 0.10 and c² = 0.58; high SES h² = 0.72 and c² = 0.15. The interaction improves fit for full-scale IQ (chi-square 15.8, p = 0.001) and performance IQ, not for verbal IQ (p = 0.3).

Tucker-Drob and Bates (2016), 24,926 pairs, find a U.S. Gene × SES effect (a′ = 0.074) that moves heritability from 26 percent at 2 SD below mean SES to 61 percent at 2 SD above it. Outside the United States the interaction is −0.027 and not significant.

### Disproven Ideas / Dead Ends

The claim that later studies reproduce a swing from about zero heritability in poverty to nearly 100 percent in affluence is dropped. The meta-analysis supports a smaller U.S. interaction and no positive interaction in Western Europe and Australia. The 2003 paper still rejects a single nature-versus-nurture split inside its own poor-to-affluent U.S. sample.

### Next Open Hypothesis

Question 7: In Brosnan and de Waal 2003, what was the subject count, and what exchange or refusal rates does the paper report for the inequality condition versus the food-control condition in which no partner received the better reward?

## Cycle 7

### Verified Facts & Numbers

Question 7 asked for the capuchin subject count and the inequality versus food-control rates.

Five adult females completed the four conditions. Exchange tendency differed across conditions, F(3,16) = 25.78, P < 0.001. The printed pairwise result is that effort control (partner is handed a grape and does not exchange) produced more refusal than food control (grape placed where an absent partner would sit), Tukey P < 0.05, and more refusal than the equality test. Non-exchanges rose across inequality trials (P = 0.18) and fell across food-control trials (P = 0.06). With five subjects the Wilcoxon test could not go below 0.06.

### Disproven Ideas / Dead Ends

The specific claim that inequality refusals were 43 percent and food-control refusals were 49 percent is dropped. Those figures were in a search snippet, not in the 2003 prose that was opened and not in the Wynne 2004 abstract that was opened. Figure 1 holds the rates, and its bars were not readable as numbers.

### Next Open Hypothesis

Question 8: What sample size and principal quantitative result on seeing does Povinelli and Eddy 1996 report for young chimpanzees, and what success rates does Hare, Call, Agnetta, and Tomasello 2000 report for subordinate chimpanzees taking food that only they can see?

## Cycle 8

### Verified Facts & Numbers

Question 8 asked for the Povinelli and Eddy sample and result, and for the Hare, Call, Agnetta, and Tomasello success rates.

Povinelli and Eddy used six chimpanzees in Experiment 1. They chose the person facing them over the person facing away (t(5) = 5.0, p = 0.004; replication t(5) = 7.9, p = 0.0005). Five of six were perfect on the first four front-versus-back probes. The same animals did not differ from 50 percent chance when the difference was a blindfold, a bucket, or hands over the eyes (p > 0.36).

Hare et al. 2000, Experiment 1, used nine subordinates. Of the food they obtained when one piece was hidden in their own cage, 83 percent was that hidden piece (Wilcoxon T = 45, N = 9, P < 0.01). In Experiment 3, with a head start so they chose before the dominant was released, they approached the hidden piece on 73.4 percent of approach trials and the visible piece on 26.6 percent. Of the food they then obtained, 62.8 percent was the hidden piece.

### Disproven Ideas / Dead Ends

These are not two measurements of one test. Povinelli and Eddy measured begging from humans. Hare et al. measured competition with another chimpanzee. A claim that the papers contradict each other on the same success rate is dropped. Hare et al. also record the alternatives they tried to close: blocked physical access, and choosing hidden food only because the dominant was out of sight.

### Next Open Hypothesis

None. Questions 1 through 8 in the research brief now have kept findings from the primary papers. The loop stops because the brief is answered, not because of three empty cycles.
