# Johnson and Bouchard 2011 MISTRA ability matrix

## Citation

Johnson W, Bouchard TJ Jr. The MISTRA data: Forty-two mental ability tests in three batteries. Intelligence. 2011;39(2–3):82–88. DOI 10.1016/j.intell.2011.02.010.

Remote primary (not a file in `research/raw/`): https://doi.org/10.1016/j.intell.2011.02.010

Author copy read in full on 2026-12-03: https://www.isironline.org/wp-content/uploads/2014/04/MISTRAData.pdf

## Core thesis

The paper releases the phenotypic correlation matrix of 42 mental-ability tests from the Minnesota Study of Twins Reared Apart so other researchers can use it. It describes who contributed scores and the sample's full-scale WAIS mean. It does not print monozygotic or dizygotic reared-apart correlations.

## Coverage

Related: [[wendy-johnson]] [[thomas-bouchard]] [[johnson-2007-vpr-mistra]] [[twin-design]] [[joseph-2022-mistra-reevaluation]]

The eight-page author copy was read from the cover notice through the references on page 88, including Table 1 on page 84 and Table 2 on pages 85–87. It was not copied into `research/raw/`.

## Verified Facts & Numbers

### V019 — KEEP

- Read 2026-12-03. Not a legacy ledger id.
- Locator: Intelligence 39:82, abstract.
- Remote primary, not a local raw copy: https://doi.org/10.1016/j.intell.2011.02.010
- The abstract prints that MISTRA was initiated in 1979 and continued until 2000, and that it consisted of 139 pairs of twins separated in early childhood and not reunited until adulthood, plus members of their families. Those participants completed 42 mental ability tests from three batteries.
- Adversarial check: section 1.1 on page 83 prints a smaller count for people who contributed mental-ability scores. V019 is the study size in the abstract. It is not the score-file count in V020, and it is not an MZA or DZA correlation.

### V020 — KEEP

- Read 2026-12-03. Not a legacy ledger id.
- Locator: Intelligence 39:83, section 1.1, including footnote 1.
- Remote primary, not a local raw copy: https://doi.org/10.1016/j.intell.2011.02.010
- The page prints that 127 twin pairs, 2 sets of triplets, 116 spouses of twins, and 57 other family members contributed mental ability scores (186 males, 247 females). Ages ranged from 18 to 79 years. Education ranged from less than high school to post-graduate experience. Most lived in North America, Great Britain, and Australia.
- Footnote 1 prints that this file differs by one twin pair from participant information reported previously, because one twin pair, age 11, and one spouse duplication were included in those analyses and were excluded here. The footnote says those exclusions did not affect prior results, and that the authors wished to limit the data for general analysis to adults.
- Adversarial check: [[johnson-2007-vpr-mistra]] footnote 2 describes a different cut of the twin file (128 pairs and 2 triplet sets, then deletions, leaving 126 reared-apart pairs). V020 adds spouses and other family members. It is not a reared-apart-pairs-only count, and it does not replace the 126-pair count.

### V021 — KEEP

- Read 2026-12-03. Not a legacy ledger id.
- Locator: Intelligence 39:84 continuing onto 39:87, section 1.2.3.
- Remote primary, not a local raw copy: https://doi.org/10.1016/j.intell.2011.02.010
- The section prints: average WAIS full-scale IQ in the MISTRA sample was 109.7 (range 79–140), with a standard deviation of 11.8, normed at the 1955 level. After the adjustment Jensen summarized for secular change since 1955, the average was 101.3 (range 61.1–139.9), with a standard deviation of 14.8. The same paragraph says the adjustment increased the standard deviation because IQ was positively correlated with age in this sample.
- Adversarial check: [[johnson-2007-vpr-mistra]] V013 prints 109.6 (SD 11.8, range 79–140) and adjusted 101.2 (SD 14.8, range 61.1–139.9). The ranges match. The means differ by 0.1. Footnote 1 on the 2011 page says the age-11 pair and the spouse duplication "did not affect prior results." The two papers still print different means. Both stay KEEP for the page that prints them. Neither mean is an MZA or DZA correlation. See Contested Claims.

### V022 — KEEP

- Read 2026-12-03. Not a legacy ledger id.
- Locator: Intelligence 39:87, section 1.2.4, and Table 2 on pages 85–87.
- Remote primary, not a local raw copy: https://doi.org/10.1016/j.intell.2011.02.010
- Section 1.2.4 prints that all test scores were adjusted for age, age squared, sex, age × sex, and age squared × sex, and that the saved values were standardized residuals. Small amounts of missing data were handled by maximum-likelihood estimation. Table 2 is the correlation matrix of those test scores. The notes list 42 tests. The rows are tests, not twin types.
- Adversarial check: a reader can mistake Table 2 for twin intraclass correlations. The table has no MZA column, no DZA column, and no full-scale WAIS row. F022 on [[joseph-2022-mistra-reevaluation]] stays dropped.

## Contested Claims

### Means 109.7 / 101.3 against 109.6 / 101.2

- [[johnson-2007-vpr-mistra]] section 1.2.3 prints average full-scale WAIS 109.6 and Flynn-adjusted 101.2 for the sample described there.
- This 2011 section 1.2.3 prints 109.7 and 101.3, with the same ranges and the same standard deviations (11.8 and 14.8).
- Footnote 1 says the later file drops one age-11 pair and one duplicated spouse, and that this "did not affect prior results."
- The split is the printed tenth. It is not a conflict about the range or the standard deviation. It does not revive a full-scale MZA correlation of 0.62 or a full-scale DZA correlation of 0.50.

## Disproven Ideas / Dead Ends

### Full-scale MZA 0.62 and DZA 0.50 are not in this article

- Claim tested: this data paper is the missing primary table of near-full-sample full-scale WAIS correlations, 0.62 for MZA and 0.50 for DZA.
- Result: DROP. Pages 82–88 do not print 0.62, 0.50, or an MZA-versus-DZA full-scale correlation. Table 2 is a test-by-test phenotypic matrix.
- F022 on [[joseph-2022-mistra-reevaluation]] stays dropped. Segal, Born Together—Reared Apart (2012), pages 285–286, was not opened. Google Books did not serve those pages on 2026-12-03, and the Internet Archive has no copy of the book.

## Next Open Hypothesis

A primary results table that prints both full-scale MZA and DZA WAIS correlations is still required before any revival of F022. This 2011 article is the phenotypic matrix and the sample mean, not that table.
