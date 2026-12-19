# Briley and Tucker-Drob 2013 longitudinal heritability

## Citation

Briley DA, Tucker-Drob EM. Explaining the increasing heritability of cognitive ability across development: a meta-analysis of longitudinal twin and adoption studies. Psychological Science. 2013;24(9):1704–1713. DOI 10.1177/0956797613478618. PMID 23818655. PMCID PMC3954471.

Corrigendum: Psychological Science. 2021;32(3):466. DOI 10.1177/0956797621994569. PMID 33593166.

Remote primary (not a file in `research/raw/`): the NIH author manuscript on PMC, https://pmc.ncbi.nlm.nih.gov/articles/PMC3954471/. The corrigendum text was read at https://journals.sagepub.com/doi/10.1177/0956797621994569. The publisher PDF was not opened. The corrigendum says a coding error affected only the nonshared-environment trendline in Figure 2, that Table 2 and the text were already correct, and that the conclusions were unaffected. It points to reproducible code and data at https://osf.io/3yp8x/. That archive was opened on 2026-12-11 and was not copied into `research/raw/`. The two files read were the codebook CSV at https://osf.io/download/5t6p9/ and the knit HTML at https://osf.io/download/jc53p/. The journal supplemental PDF that holds Figures S1 and S2 was not opened.

## Core thesis

A meta-analysis of longitudinal twin and adoption studies finds that, within studies, a longer gap between cognitive assessments is associated with a larger increase in heritability and a larger decrease in shared environment. The authors read early increases as new genetic influences and later increases as amplification of genetic influences already present. Every sample was reared together. The age range stops at 18 years.

## Coverage

Related: [[heritability]] [[twin-design]] [[haworth-2010-g-age]] [[bouchard-2013-wilson-effect]] [[daniel-briley]] [[elliot-tucker-drob]]

Read 2026-12-07 from the PMC author manuscript of the published article, and from the 2021 corrigendum. Read 2026-12-11 from the OSF codebook and the knit HTML named in the corrigendum. None of those was copied into `research/raw/`. The journal supplemental PDF was not opened. This is not a reared-apart WAIS table.

## Verified Facts & Numbers

Local raw copy: MISSING. See `research/raw/README.md`.

### V055 — KEEP

- Locator: abstract, and the Method paragraph that counts sibling types.
- Sixteen articles and 11 unique samples give longitudinal data on 11,500 twin and sibling pairs, all reared together, measured at least twice between 6 months and 18 years.
- The same paragraph splits those pairs into 4,047 monozygotic, 7,169 dizygotic, 141 adoptive-sibling, and 143 nonadoptive-sibling pairs. Those four counts add to 11,500.
- The analyses use 125 unique pairs of repeated measures.
- The discussion says the meta-analysis was derived from objective assessments of more than 23,000 individuals, from a relatively small number of independent longitudinal samples.
- Table 1, weighted per sample rather than by participant, prints baseline age M = 4.22 years (SD 2.86, range 0.50–12.00), interval M = 4.31 years (SD 3.38, range 0.33–15.00), follow-up age M = 8.52 (SD 4.33, range 1.00–18.10), female 50.10% (range 47–58), and non-White 8.45% (range 0–39).

### V056 — KEEP

- Locator: Table 2, primary model, and the Method paragraph that states the centering values.
- Age and the interval between measurements were centered at 4.22 and 4.31 years. The Time-1 variance components were centered at a² = .36, c² = .43, and e² = .22, described as the values expected at the average baseline age.
- Change in a²: intercept 0.100 (SE 0.009), participant-age coefficient 0.023 (SE 0.007), time-between-assessments coefficient 0.028 (SE 0.009), Time-1 estimate −0.854 (SE 0.161). The text marks the time coefficient p < .01 and the age coefficient p < .01.
- Change in c²: intercept −0.177 (SE 0.015), age coefficient −0.011 (SE 0.006, marked p < .10), time coefficient −0.038 (SE 0.011, p < .001).
- Change in e²: intercept 0.039 (SE 0.010), age coefficient −0.011 (SE 0.004, p < .05), time coefficient 0.019 (SE 0.004, p < .001).
- These are regression coefficients for change, not heritability at ages 9, 12, and 17. They do not replace [[haworth-2010-g-age]] Table 3.

### V057 — KEEP

- Locator: Table 2, Alternate Model 1 and Alternate Model 2, rows for change in a².
- Without the Twins Early Development Study, the time coefficient is 0.026 (SE 0.009). Without precision weights, it is 0.025 (SE 0.010). Both stay positive. The text marks the first p < .01 and the second p < .05.
- The same two rows print age coefficients of 0.023 (SE 0.009) and 0.023 (SE 0.011).

### V058 — KEEP

- Locator: Table 4, primary model, innovation of A; Table 3, primary model, amplification of A; the results paragraph that states p = .06.
- Innovation of A: intercept 0.293 (SE 0.011), age coefficient −0.033 (SE 0.005), time coefficient 0.045 (SE 0.008). The text says the intercept is significantly positive and the age coefficient is significantly negative.
- Amplification of A: intercept −0.217 (SE 0.026), age coefficient 0.089 (SE 0.048), time coefficient −0.006 (SE 0.027). The text says the age coefficient is marginally significant, p = .06.
- Alternate Model 1 and Alternate Model 2 print amplification-of-A age coefficients 0.053 (SE 0.008) and 0.055 (SE 0.008), both marked p < .001, with intercepts −0.137 (SE 0.021) and −0.124 (SE 0.029).

### V064 — KEEP

- Locator: the OSF codebook `Data for Briley & Tucker-Drob (2013, Psyc Sci).csv`, and the variable note at the top of the knit HTML.
- The CSV has 125 data rows, 16 `ArticleID` values, and 11 `UarticleID` values. Four datasets are used by more than one article ID: 3001 also covers 3009 (22 rows), 3019 also covers 3038 and 3039 (11 rows), 3025 also covers 3026 (4 rows), and 3034 also covers 3037 (12 rows). The other seven dataset IDs are 3002 (28), 3003 (9), 3014 (1), 3016 (6), 3020 (28), 3030 (1), and 3032 (3). Those row counts sum to 125.
- The HTML defines `effn` as the effective number of rows contributed per dataset. Each dataset has one `effn`, and those eleven values are the same row counts.
- `age1` runs from 0.5 to 12.0, `age2` from 1.0 to 18.1, and `diff` from 0.33 to 15. Those ends match the Table 1 ranges in V055.
- The CSV does not print 11,500, 4,047, or 7,169. The pair counts stay on the manuscript, not in this file.

### V065 — KEEP

- Locator: the knit HTML, the model titled "Change in A - Primary Model," the `DEFINE` block and the unstandardized parameter table printed under it.
- The weight is `w = (1/effn)*(1/(deltah2se^2))`. Age is entered as `Age1-4.215`, the lag as `diff-4.307`, and the Time-1 heritability as `h2t1-.360`. The manuscript rounds those three constants to 4.22 years, 4.31 years, and .36.
- The printed primary estimates are age 0.023 (SE 0.007, p = 0.001), time 0.028 (SE 0.009, p = 0.002), Time-1 −0.854 (SE 0.163), and intercept 0.100 (SE 0.009).
- The same file's primary model for change in c² prints intercept −0.177 (SE 0.015), age −0.011 (SE 0.006), time −0.038 (SE 0.011), and Time-1 −0.777 (SE 0.088). The primary model for change in e² prints intercept 0.039 (SE 0.010), age −0.011 (SE 0.004), time 0.019 (SE 0.004), and Time-1 −0.888 (SE 0.134).
- The time slopes 0.028, −0.038, and 0.019 match Table 2. The Time-1 standard errors do not. See Contested Claims.

### V066 — KEEP

- Locator: the knit HTML, the first model titled "Innovation of A - Primary Model," not the later block with the same title whose intercept is 0.146.
- The printed estimates are intercept 0.295 (SE 0.011), age −0.032 (SE 0.005), time 0.045 (SE 0.008), and Time-1 0.074 (SE 0.129).
- PMC Table 4 prints intercept 0.293 (SE 0.011), age −0.033 (SE 0.005), time 0.045 (SE 0.008), and Time-1 0.081 (SE 0.126). The time slope matches. The intercept, the age slope, and the Time-1 estimate do not.

### V067 — KEEP

- Locator: the knit HTML, the first model titled "Amplification of A - Primary Model."
- The printed estimates are intercept −0.217 (SE 0.027), age 0.089 (SE 0.049, p = 0.067), and time −0.006 (SE 0.028).
- PMC Table 3 prints intercept −0.217 (SE 0.026), age 0.089 (SE 0.048), and time −0.006 (SE 0.027). The point estimates −0.217 and 0.089 match. The standard errors do not, and the archived p value is 0.067 where the manuscript prose says p = .06.

## Contested Claims

### Age 8, amplification against a primary-model p of .06

- The abstract says innovative genetic influences predominate in early childhood, innovation quickly diminishes, and amplified influences account for increasing heritability following age 8 years.
- The results paragraph on Figure 3 says that by approximately age 8, genetic amplification effects become predominant and innovative genetic effects reach zero. The conclusion repeats "by approximately 8 years of age."
- Table 3's primary age coefficient for amplification of A is 0.089 (SE 0.048). The same paragraph says p = .06 and says the primary model did not estimate that parameter very precisely. The two alternate models make the age coefficient significant.
- Both the prose and the table stay. The age-8 sentence is the authors' reading of Figure 3. It is not a coefficient printed as exactly 8, and it is not significant at .05 in the primary model.
- The 2021 archive prints p = 0.067 for that age coefficient (V067). The manuscript prose prints p = .06. The point estimate 0.089 is in both. The p values stay as printed. 0.067 rounded to two decimals is .07, not .06.

### The 2021 archive against Table 2 and Table 4

- The corrigendum says Table 2 was already correct and points to https://osf.io/3yp8x/ for the code and data.
- V065: the archive reprints the primary time slopes 0.028 (SE 0.009), −0.038 (SE 0.011), and 0.019 (SE 0.004). On the same three rows it prints Time-1 standard errors 0.163, 0.088, and 0.134. The PMC table prints 0.161, 0.087, and 0.132.
- The archive's Alternate Model 2 for change in a² prints intercept 0.079 (SE 0.029) and Time-1 SE 0.237. Table 2 prints 0.078 (SE 0.028) and Time-1 SE 0.233. Its Alternate Model 1 prints Time-1 SE 0.204 against the table's 0.201.
- V066: the archive's innovation-of-A intercept is 0.295 and its age slope is −0.032. Table 4 prints 0.293 and −0.033. The shared time slope 0.045 (SE 0.008) is in both.
- The headline slopes stay KEEP from the manuscript. The archive's own printed cells stay KEEP from the HTML. The cells that differ stay contested. The archive does not replace Table 2 or Table 4.

### This slope against Haworth's age triple

- [[haworth-2010-g-age]] Table 3 prints A = 0.41, 0.55, and 0.66 at mean ages 9, 12, and 17.
- This paper's introduction cites that study as an increase from 41% at age 9 to 66% at age 17. It does not print the middle 0.55.
- Table 2's time coefficient of 0.028 is the change in the heritability proportion per year of lag, with age controlled. It is not an ACE estimate at those three ages. Neither number replaces the other.

## Disproven Ideas / Dead Ends

### This paper prints Devlin's 0.85 or Finkel's 0.80 and 0.84

- Claim tested: the adult monozygotic correlations listed in [[bouchard-2013-wilson-effect]] are in this meta-analysis.
- Result: DROP as a result of this meta-analysis. The age range ends at 18 years. [[devlin-1997-heritability-iq]] was opened on 2026-12-10. Nature 388 Table 2 prints the 0.85 there, as an all-study weighted average, not in this paper. Finkel, Pedersen, McGue, and McClearn, Behavior Genetics 25:421–431 (1995), was checked again on 2026-12-11 and was not opened. The 0.80 and 0.84 stay not KEEP.

### This paper is the adult reared-apart mean of 0.74

- Claim tested: the 11,500 pairs include the adult MZA mean cited to Bouchard 2009.
- Result: DROP. The Method says all studies used a reared-together design. Bouchard, Annals of Human Biology 36:527–544 (2009), was checked again on 2026-12-11 and was not opened. 0.74 stays not KEEP.

### Figure 2 is the nonshared-environment result

- Claim tested: the published Figure 2 trendline for the nonshared environment is a results table.
- Result: DROP. The 2021 corrigendum says that trendline was incorrect because of a coding error, and that Table 2 and the text were the correct results. V056 is the Table 2 row.

### Adversarial check of the 0.028 time slope

- The coefficient is a meta-regression of within-study change, centered at an interval of 4.31 years, not a heritability of 0.028.
- Removing TEDS moves it to 0.026. Dropping precision weights moves it to 0.025. The sign and the text's significance marks hold in both alternate rows (V057).
- The discussion says only 13.6% of extracted effect-size sets had usable covariance matrices, so the models are proportions, not changes in raw variance. It also says the cognitive test changed for 64.8% of extracted effect-size sets. A dummy for that change was significant for genetic innovation. The age coefficient in those models moved by .001 and remained significant. That check is about the innovation age slope, not a replacement for 0.028.
- The 0.028 stands as the printed primary time coefficient for change in a². It does not stand as Haworth's 0.41, 0.55, and 0.66, as an adult asymptote, or as a reared-apart correlation.
- Adversarial check of that slope in the archive: the same primary output row reprints 0.028 (SE 0.009) and prints the Time-1 standard error as 0.163. Table 2 prints 0.161. The slope matches. The row does not match cell for cell.

### This archive prints Finkel's 0.80 and 0.84 or the reared-apart mean 0.74

- Claim tested: the digit strings 0.74 and 0.84 in the codebook are the adult correlations named in [[bouchard-2013-wilson-effect]].
- Result: DROP. The cells are `c2t1` 0.747 on LineID 124, `AmpCSE` 0.742 on LineID 132, and `e2t2` 0.845 with `InnE` 0.844 on LineIDs 133 and 134. No cell is 0.80, 0.84, or 0.74. The age range ends at 18.1 years, and the file has no reared-apart indicator.

## Next Open Hypothesis

The OSF archive was opened on 2026-12-11. V064–V067 are KEEP. The codebook has 125 rows and does not print 11,500. The knit output reprints the time slope 0.028 and does not reprint Table 2's Time-1 standard error of 0.161. Finkel, Pedersen, McGue, and McClearn, Behavior Genetics 25:421–431 (1995), was checked again the same day. OpenAlex lists the DOI as closed, PMC has no record, and the Internet Archive has no publisher PDF. It was not opened, so 0.80 and 0.84 stay unread. Bouchard, Annals of Human Biology 36:527–544 (2009), was checked the same way and was not opened, so the five-study mean of 0.74 stays unread. The journal supplemental PDF for Figures S1 and S2 was not opened. [[davis-2009-teds-g]] was opened on 2026-12-13. It is the TEDS file this meta-analysis set aside. Its own Table 2 prints latent A = .23 and .62. That pair does not replace the time slope 0.028. Finkel et al. (1995) and Bouchard 2009 were checked again that morning and were still closed. [[bouchard-2009-spearman-g]] was opened on 2026-12-15. Table II prints the five-study mean of 0.74. This archive still does not. Finkel remains closed. A primary results table that prints both full-scale MZA and DZA WAIS correlations is still required before any revival of F022.
