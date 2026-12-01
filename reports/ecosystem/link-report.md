# KYP link verification report

Generated 2026-12-01 by `bun scripts/audit/link-check.ts --external` from the static export. Full data: `link-registry.json`.

## Summary

| Measure | Value |
| --- | --- |
| Built pages scanned | 324 |
| Rendered links scanned | 28342 |
| Internal destinations resolving | 2600 / 2607 |
| Missing route | 0 |
| Missing in-page anchor (in static HTML) | 7 |
| Broken image or media files | 0 |
| Medicine-name links pointing elsewhere | 8 |
| Pages with a link nested in a link or button | 0 |
| Built pages with no incoming rendered link | 0 |
| Distinct external URLs | 26 |
| External: not-found | 18 / 26 |
| External: ok | 5 / 26 |
| External: redirect | 3 / 26 |

A static-HTML check cannot see content that only appears after JavaScript runs. A missing anchor needs a browser check before it is called broken. `blocked-to-bots` means the site refused an automated request, not that the page is gone.

## Medicine names in page text

Counts exact generic names in `<main>` text of the built pages. A page naming its own medicine is not counted. Every mention is counted, including repeats; a linking component should link the first mention only, so the unlinked figure is an upper bound, not a target.

| Area | Pages | Links whose text is a medicine name | Unlinked mentions |
| --- | --- | --- | --- |
| /drugs | 186 | 3554 | 3176 |
| /psychiatry | 112 | 3088 | 1507 |
| /compare | 2 | 32 | 145 |
| /interactions | 1 | 16 | 145 |
| /diseases | 1 | 63 | 73 |
| /substances | 3 | 52 | 27 |
| /enter | 1 | 20 | 4 |
| / | 1 | 20 | 4 |
| /medicine | 1 | 16 | 1 |
| /study | 4 | 64 | 1 |
| /anatomy | 1 | 16 | 0 |
| /dashboard | 1 | 0 | 0 |
| /ecg-lab | 1 | 16 | 0 |
| /learn | 1 | 16 | 0 |
| /legal | 2 | 32 | 0 |
| /quiz | 3 | 48 | 0 |
| /reset | 1 | 16 | 0 |
| /synapse-studio | 1 | 16 | 0 |
| /welcome | 1 | 0 | 0 |

## Internal problems

| Destination | Problem | Found in | Source pages | Example source |
| --- | --- | --- | --- | --- |
| /#categories | missing-anchor | rendered-link, search-index | 2 | / |
| /#knowledge-graph | missing-anchor | rendered-link, search-index | 2 | / |
| /#side-effects | missing-anchor | rendered-link, search-index | 2 | / |
| /#timeline | missing-anchor | rendered-link | 1 | /learn |
| /diseases/major-depressive-disorder#differential-diagnosis | missing-anchor | record-knowledge-graph | 1 | /diseases/major-depressive-disorder |
| /diseases/major-depressive-disorder#severity-scales | missing-anchor | record-knowledge-graph | 1 | /diseases/major-depressive-disorder |
| /welcome#main-content | missing-anchor | rendered-link | 1 | /welcome |

## Medicine-name links pointing elsewhere

| Source | Link text | Goes to | Medicine record |
| --- | --- | --- | --- |
| /enter | Sertraline | /synapse-studio#sertraline | /drugs/sertraline |
| /enter | Haloperidol | /synapse-studio#haloperidol | /drugs/haloperidol |
| /enter | Diazepam | /synapse-studio#diazepam | /drugs/diazepam |
| /enter | Lithium | /synapse-studio#lithium | /drugs/lithium |
| / | Sertraline | /synapse-studio#sertraline | /drugs/sertraline |
| / | Haloperidol | /synapse-studio#haloperidol | /drugs/haloperidol |
| / | Diazepam | /synapse-studio#diazepam | /drugs/diazepam |
| / | Lithium | /synapse-studio#lithium | /drugs/lithium |

## Pages with no incoming rendered link

None.

## External URLs checked by hand

| URL | Checked | Result |
| --- | --- | --- |
| https://www.nhs.uk/medicines/amitriptyline/ | 2026-12-01 | confirmed dead (HTTP 404 in a browser) |
| https://smokefree.gov/quit-smoking/medicines | 2026-12-01 | confirmed dead (HTTP 404 in a browser) |
| https://www.rcpsych.ac.uk/mental-health/mental-health-conditions/obsessive-compulsive-disorder-ocd | 2026-12-01 | confirmed dead (HTTP 404 in a browser) |
| https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fda-drug-safety-communication-abnormal-heart-rhythms-associated-high-doses-celexa-citalopram | 2026-12-01 | confirmed dead (HTTP 404 in a browser) |
| https://www.fda.gov/drugs/drug-safety-and-availability/medication-guides | 2026-12-01 | works in a browser; moved to /drugs/fdas-labeling-resources-human-prescription-drugs/patient-labeling-resources |

A failed automated request that is not listed here has not been confirmed in a browser.

## External URLs that did not return a plain success

| URL | Result | Code | Redirects to | Used by |
| --- | --- | --- | --- | --- |
| https://iocdf.org/about-ocd/treatment/meds/ | redirect | 200 | https://iocdf.org/about-ocd/ocd-treatment-guide/medication/ | 2 (/drugs/clomipramine) |
| https://smokefree.gov/quit-smoking/medicines | not-found | 404 |  | 1 (/drugs/bupropion) |
| https://www.accessdata.fda.gov/drugsatfda_docs/label/2007/020415s024lbl.pdf | not-found | 404 |  | 1 (/drugs/mirtazapine) |
| https://www.accessdata.fda.gov/drugsatfda_docs/label/2009/021285s016lbl.pdf | not-found | 404 |  | 1 (/drugs/fluoxetine) |
| https://www.accessdata.fda.gov/drugsatfda_docs/label/2009/021511s010lbl.pdf | not-found | 404 |  | 1 (/drugs/fluvoxamine) |
| https://www.accessdata.fda.gov/drugsatfda_docs/label/2014/020936s062lbl.pdf | not-found | 404 |  | 1 (/drugs/paroxetine) |
| https://www.accessdata.fda.gov/drugsatfda_docs/label/2016/019839s74lbl.pdf | not-found | 404 |  | 1 (/drugs/sertraline) |
| https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/008683s079lbl.pdf | not-found | 404 |  | 1 (/drugs/amitriptyline) |
| https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/018644s039lbl.pdf | not-found | 404 |  | 1 (/drugs/bupropion) |
| https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/020699s040lbl.pdf | not-found | 404 |  | 1 (/drugs/venlafaxine) |
| https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/020822s052lbl.pdf | not-found | 404 |  | 1 (/drugs/citalopram) |
| https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/021323s046lbl.pdf | not-found | 404 |  | 1 (/drugs/escitalopram) |
| https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/019906s050lbl.pdf | not-found | 404 |  | 1 (/drugs/clomipramine) |
| https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/021427s053lbl.pdf | not-found | 404 |  | 1 (/drugs/duloxetine) |
| https://www.fda.gov/drugs/drug-safety-and-availability/medication-guides | not-found | 404 |  | 132 (/drugs/acamprosate) |
| https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fda-drug-safety-communication-abnormal-heart-rhythms-associated-high-doses-celexa-citalopram | not-found | 404 |  | 1 (/drugs/citalopram) |
| https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fda-drug-safety-communication-abnormal-heart-rhythms-associated-high-doses-citalopram-celexa | not-found | 404 |  | 1 (/drugs/escitalopram) |
| https://www.nhs.uk/medicines/amitriptyline/ | not-found | 404 |  | 1 (/drugs/amitriptyline) |
| https://www.nimh.nih.gov/health/publications/obsessive-compulsive-disorder-when-unwanted-thoughts-take-over | redirect | 200 | https://www.nimh.nih.gov/health/publications/obsessive-compulsive-disorder-when-unwanted-thoughts-or-repetitive-behaviors-take-over | 1 (/drugs/clomipramine) |
| https://www.rcpsych.ac.uk/mental-health/mental-health-conditions/obsessive-compulsive-disorder-ocd | not-found | 404 |  | 1 (/drugs/clomipramine) |
| https://www.rcpsych.ac.uk/mental-health/treatments-and-wellbeing/antidepressants | redirect | 200 | https://www.rcpsych.ac.uk/patients-and-carers/treatments-and-wellbeing/antidepressants | 11 (/drugs/amitriptyline) |
