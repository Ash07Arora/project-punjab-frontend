# Project Punjab: Research Dossier

**Research cut-off:** 12 December 2026  
**Geography:** State of Punjab, India (not Punjab, Pakistan)  
**Purpose:** Evidence base for a public-facing, multi-page research dashboard prototype. This document is a research synthesis, not a claim that all possible Punjab evidence has been exhausted.

## 1. Research approach and coverage

The supplied field guide contains 100 starting websites. All 100 starting URLs were opened or submitted for opening in the browser research tool. The companion [100-source coverage register](100-source-register.csv) preserves every URL and the guide's stated intended use. A portal visit is only an initial check: it does not mean that every associated report, table, API, or dashboard has been downloaded and verified. Some sites redirect, rely on JavaScript, or returned errors in the browser reader; those access limitations are not evidence that the source itself is invalid.

The 100 entries serve different roles. Some publish Punjab-specific numeric data; others provide all-India methods and standards, research literature, legal context, or services. International sites provide comparison context, not Punjab-certified administrative counts. The dashboard should not force a number from every website. The source register marks individual extraction as pending until each actual source item is captured with its date, period, geography, definition, unit, table/page and caveat.

The design brief points toward a public research dashboard with district navigation, a research explorer and a searchable library. That calls for an evidence layer with traceable sources and caveats, rather than a single blended “Punjab score.”

## 2. Evidence principles

1. **Keep constructs separate.** Survey prevalence, treatment need, service use, police cases, arrests, overdose deaths, budget allocations and beneficiaries are different measures. They cannot be combined into one trend or interpreted as substitutes.
2. **Show the data vintage.** Every card, chart and map should display its reference period and publication date. “Latest” should refer to the latest released source, not the latest year a user selects.
3. **Preserve the geographic level.** State estimates are not district estimates. Do not downscale a Punjab survey result to district boundaries. For maps, show only the geography actually measured.
4. **Retain source definitions.** Store numerator, denominator, population age range, survey design, unit and source table/page. Do not silently merge a parliamentary reproduction with an original report when denominators differ.
5. **Treat administrative counts as recorded activity.** Crime and service counts depend on reporting and institutional practice. They do not directly measure population prevalence, unmet need, quality or outcomes.
6. **Keep sensitive data aggregate.** No person-level identification, named small groups, sensitive facility targeting, or inferred individual risk. Suppress small counts where re-identification could be possible.
7. **Separate evidence from interpretation.** Display a sourced fact first; keep proposed explanations clearly labeled as hypotheses unless supported by research design that can establish them.

## 3. Core findings and usable data streams

### 3.1 Substance-use estimates: useful baseline, old and method-dependent

The AIIMS/NDDTC **Magnitude of Substance Use in India** is a 2018 survey report published in 2019. It combined household survey methods and respondent-driven sampling/multiplier approaches; the report itself discusses under-reporting and method limitations. For Punjab, it reports an estimated 3.3 lakh people with opioid dependence and 6.8 lakh estimated to need help for harmful use or dependence, while citing substantially different earlier estimates (2.3 lakh and 2.7 lakh) based on other studies/methods. These are estimates from different vintages and methodologies, not a current district-level count. Do not average them or plot them as a continuous series. [AIIMS/NDDTC report](https://www1.aiims.edu/images/pdf/Departments_Centers/NDDTC/Magnitude_Substance_Use_India_REPORT.pdf)

The Punjab state household survey published by Avasthi and colleagues used a representative household sample of 13,295 people aged 11–60 in 2015–16, alongside a separate rapid-assessment component. Its estimates and its discussion of people seeking treatment should be labeled by component and sample. A separate NMHS state report sampled four Punjab districts; its prevalence and treatment-gap estimates are informative but are not a current census of all Punjab districts. [Statewide household survey paper](https://www.sciencedirect.com/science/article/pii/S1876201817305671), [Punjab NMHS report](https://indianmhs.nimhans.ac.in/phase1/Docs/statereports/Punjab-NMHS-Report.pdf), [NMHS paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC6676856/)

**Dashboard use:** a “What surveys have estimated” research page with vintage labels, age range, method, uncertainty/limitations and side-by-side study cards. Do not present the old figures as a live “current users” counter or paint them onto district polygons.

### 3.2 NFHS-6: latest broad health and household survey round

As of the research cut-off, the official NFHS portal lists NFHS-6 (2023–24): nationwide fieldwork ran May 2023–December 2024 across 715 districts; Punjab fieldwork ran March–October 2024. State fact sheets were released 29 May 2026 and district fact-sheet compendiums for the remaining states were released in August 2026. Punjab's state compendium records 19,616 households, 20,135 women and 3,160 men interviewed. Individual NFHS-6 microdata were not publicly available on the portal when checked; public fact sheets are usable. [NFHS release details](https://www.nfhsiips.in/nfhsuser/release-details.php), [Punjab fact-sheet compendium](https://nhm.gov.in/New-Update-2025-26/NFHS-6-factsheet.pdf), [NFHS data request page](https://www.nfhsiips.in/nfhsuser/datarequest.php)

**Dashboard use:** state and district fact-sheet indicators, subject to what each table actually publishes. Show survey round, fieldwork year and district sample context. Compare NFHS-5 and NFHS-6 only for indicators with compatible definitions and population bases.

### 3.3 Recorded NDPS crime: current administrative signal, not prevalence

The latest NCRB Crime in India report found for this research is 2024. Its NDPS Act table reports 8,973 registered cases in Punjab (29.0 per lakh population), divided in the table into 2,913 personal-consumption cases and 6,060 possession-for-trafficking cases. NCRB cautions that states/UTs should not be compared purely on crime figures. Its methodology says the inputs are police-recorded state data, uses the principal-offence rule, and uses projected 2020 population figures based on the 2011 Census for 2024 denominators. The table is an administrative measure of registered incidents, not a prevalence estimate or a count of unique people. [NCRB 2024 NDPS table](https://www.ncrb.mha.gov.in/uploads/files/TABLE1A51.pdf), [NCRB 2024 methodology](https://www.ncrb.mha.gov.in/uploads/files/7CIIMethodology2024.pdf), [NCRB Crime in India landing page](https://www.ncrb.mha.gov.in/crime-in-india)

Some earlier/later parliamentary and secondary reproductions report differing figures for a given year. Keep the source edition and extraction date with every annual observation; reconcile the original annual table before plotting a long trend. Never read a rise in cases as a direct rise in substance use.

### 3.4 Overdose deaths: classification and period mismatch

NCRB's Accidental Deaths and Suicides in India tables are one source for calendar-year administrative counts, but do not necessarily match police affidavits or health records. Media reporting of a Punjab police affidavit referred to 266 overdose deaths over three financial years (2020–21 through 2022–23), whereas NCRB calendar-year totals have been reported differently. The periods, source systems and coding definitions differ, so these should not be chained together without reconciliation. [NCRB ADSI report/table directory](https://www.ncrb.mha.gov.in/accidental-deaths-suicides-in-india-table-content.html), [example of affidavit reporting and definition caveat](https://indianexpress.com/article/express-exclusive/deaths-overdose-drugs-punjab-hinterland-9081656/)

**Dashboard use:** keep these as separate series, label financial/calendar year, source system, classification and any known scope difference. No district-level display unless the source's geography and cell sizes support safe publication.

### 3.5 Treatment and prevention capacity: activity counts are not outcomes

A 2024 parliamentary answer lists Punjab's then-supported NAPDDR centres as 7 Integrated Rehabilitation Centres for Addicts, 2 Outreach and Drop-In Centres, and 1 Community-based Peer-led Intervention project. A 2026 parliamentary answer lists beneficiaries at supported Punjab centres of 10,534 (2020–21), 10,159 (2021–22), 11,239 (2022–23), 11,486 (2023–24) and 11,603 (2024–25). The answer does not define whether beneficiaries are unique individuals or specify treatment completion, quality or outcomes. These figures should be called reported beneficiaries at supported centres, not “people recovered” or total statewide treatment coverage. [2024 centre roster and NAPDDR response](https://sansad.in/getFile/loksabhaquestions/annex/182/AU2491_CA6f7K.pdf), [2026 beneficiary series](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/187/AU3983_7FEMN3.pdf), [NAPDDR scheme](https://socialjustice.gov.in/schemes/42)

The Punjab health department page also links a Drug De-Addiction Program. Verify present-day facility lists, service type, eligibility and opening status before using a facility locator; do not infer capacity or quality from a link alone. [Punjab Health Department](https://health.punjab.gov.in/)

### 3.6 Public health infrastructure and audit findings

CAG's Punjab public health infrastructure performance audit (Report 4 of 2024, presented in 2025) is a strong accountability source. The audited period is historical (primarily 2016–21, with some updates through 2021–22); sample-district findings must be identified as sample findings. The audit identifies facility, bed and workforce gaps and notes weaknesses in consolidated health data. It found district reporting gaps for Malerkotla in portions of the audited data, a material issue for current district comparisons. [CAG Punjab audit landing page](https://www.cag.gov.in/en/audit-report/details/121818), [CAG chapter on healthcare infrastructure](https://cag.gov.in/webroot/uploads/download_audit_report/2024/Chapter-V-Healthcare-Infrastructure-067e28e8dd92ec4.42797656.pdf)

**Dashboard use:** distinguish sanctioned posts from filled posts, facility count from operational service, and sampled audit observations from statewide administrative totals. Use the audit's audit-period language verbatim in chart metadata.

### 3.7 Education: latest Punjab school statistics found

The official UDISE+ 2024–25 state table reports Punjab: 27,281 schools, 5,908,507 enrolments and 273,130 teachers; the displayed student–teacher ratio is 22. The same table counts 2,431 single-teacher schools and 76,942 students in those schools. Treat UDISE+ as administrative school data, with a school year and reporting definitions. [UDISE+ 2024–25 state highlights](https://dashboard.udiseplus.gov.in/report-new-v.6-demo2025/static/media/UDISE%2B2024_25_Booklet_existing.118ba29d4773e6372f72.pdf), [UDISE+ portal](https://udiseplus.gov.in/)

### 3.8 Employment: 2025 PLFS is the latest annual report found

MoSPI's PLFS Annual Report 2025 provides state tables. For Punjab, the report's table on unemployment rate by usual status (principal plus subsidiary status), age 15 and above, reports an all-person rate of 5.3% for rural-plus-urban Punjab (rural 5.6%, urban 4.9%). The report separately presents current weekly status and usual principal status; those values answer different questions. PLFS changed its survey design/release frequency beginning in 2025, so series comparisons across the redesign need an explicit compatibility check. [PLFS Annual Report 2025](https://mospi.gov.in/uploads/publications_reports/publications_reports1780040415321_0624fb13-fb47-40bc-b470-7c7e9635c3ef_PLFS_2025_F_REV_29052026.pdf), [MoSPI latest releases](https://mospi.gov.in/latest-releases), [PLFS methodology / definitions](https://mospi.gov.in/uploads/publications_reports/publications_reports1780040415321_0624fb13-fb47-40bc-b470-7c7e9635c3ef_PLFS_2025_F_REV_29052026.pdf#page=55)

**Dashboard use:** include age group, employment-status concept, rural/urban coverage, survey-year and redesign note. Avoid treating job-service registrations or vacancies as actual jobs obtained.

### 3.9 Agriculture and rural economy

The 100-source list supplies a useful set of agricultural source families: DES Agriculture (crop estimates and cost studies), AGMARKNET (mandi arrivals/prices), e-NAM (platform market aggregates), PMFBY (insurance coverage and claims), PAU and ICAR (research), FCI (procurement/stocks) and MoAFW publications. Keep their measurements distinct: a mandi modal price is not farm income; insurance enrolments are not paid claims; procurement quantity is not crop production. For any dashboard figure, preserve commodity, season, state/district coverage, unit and estimate/revision status.

**Crop statistics located:** Agricultural Statistics at a Glance 2024–25 reports Punjab foodgrain area of 6.88 million hectares, production of 32.78 million tonnes and yield of 4,761 kg/ha. Keep the estimate status and commodity scope from the report table; do not treat these as farm income or district-specific observations. [Agricultural Statistics at a Glance 2024–25, state table](https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A0%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A4%BF%E0%A4%95%E0%A4%BF-%E0%A4%8F%E0%A4%95-%E0%A4%9d%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf#page=76)\n\n**Strong contextual indicator found:** CGWB's 2025 national groundwater resource assessment reports Punjab extraction stage at 156.36% (annual groundwater extraction 26.27 BCM against annual extractable resource 16.80 BCM). The report provides a state-level assessment series and block assessment categories; use method notes and do not present this as drinking-water quality or household access. [CGWB Groundwater Resource Scenario in Punjab / GWRA 2025](https://cgwb.gov.in/cgwbpnm/public/uploads/documents/17667464401940892842file.pdf)

### 3.10 District geography and data vintage

Punjab has 23 current districts; Malerkotla was constituted in 2021, after the 2011 Census geography. Census 2011 tables remain valuable for baseline population, literacy, workers and households, but do not provide current 23-district direct measures without a documented crosswalk. The CAG audit also documents that Malerkotla data were not separately available for some audited measures. [Census of India tables](https://censusindia.gov.in/census.website/data/census-tables), [Population Finder](https://censusindia.gov.in/census.website/data/population-finder), [Malerkotla district portal](https://malerkotla.nic.in/), [CAG audit chapter](https://cag.gov.in/webroot/uploads/download_audit_report/2024/Chapter-V-Healthcare-Infrastructure-067e28e8dd92ec4.42797656.pdf)

**Dashboard use:** district map can be interactive for navigation, but display a source's actual geographic resolution. Give older geography a visible boundary-vintage tag. Do not apportion state-level values to districts.

### 3.11 Public finance and economic context

The Punjab Finance Department is the primary portal for state budgets, economic survey, finance accounts and expenditure. Track budget estimates, revised estimates and actuals separately. Union budget documents are useful for central transfers and centrally sponsored scheme context, not substitutes for Punjab spending actuals. The 2025–26 Government of India Economic Survey is available as current national context. [Punjab Finance Department](https://finance.punjab.gov.in/), [Union Budget](https://www.indiabudget.gov.in/), [Economic Survey 2025–26](https://www.indiabudget.gov.in/economicsurvey/)

## 4. Evidence gaps and a practical research backlog

1. **No current, representative district-level substance-use prevalence series located.** The often-cited Punjab prevalence estimates are older and methodology-specific. District page must avoid implying current prevalence.
2. **District treatment capacity/outcomes need verification.** Current facility rosters, staffed/operational status, service types, wait time, referral and unique-person/outcome definitions are needed. Parliamentary center counts and beneficiary totals are insufficient on their own.
3. **Mortality definitions are not aligned.** Reconcile NCRB accidental-death tables, police affidavits, health department data and time periods before making a trend.
4. **Long-term NDPS counts may be revised or republished differently.** Capture each NCRB edition/table and maintain vintage-specific series; do not assume identical figures across parliamentary replies.
5. **District boundaries and district codes need a maintained crosswalk.** Census 2011 and 2021–present administrative districts differ. Add provenance for every boundary file and data crosswalk.
6. **Health, employment, household, agriculture and education data have different reporting calendars.** Avoid implying a synchronized dashboard snapshot. Every visual should display its own period.
7. **Some field-guide entries are methods/context rather than Punjab numeric sources.** WHO, World Bank, ILOSTAT, UNICEF, legal portals, research institutions and education content portals should support definitions, standards or context only where their material actually applies.
8. **The drug/social-economic census reported by the state needs an official public methods/results release before use.** Do not treat media reports about survey coverage or refusal as prevalence results.

## 5. Recommended website information architecture

- **Overview:** recent verified releases and a small set of cross-sector indicators, each with date, source and “what this measures” link.
- **District explorer:** current 23-district navigation; clicking a district opens its page, but each card states whether its data are district-specific, statewide, historical or unavailable.
- **Research explorer:** year, district, source, topic, geography level and indicator filters; downloadable dataset/source record; no mixed metric called “risk.”
- **Research library:** searchable reports, survey factsheets, audits, parliamentary answers and peer-reviewed studies with abstracts, methods, reference period and limitations.
- **Methods and data:** definitions, source versions, crosswalks, update log, corrections and a visible distinction among estimate, administrative record, spending and service activity.
- **Accessible maps/charts:** keyboard-accessible map selection and equivalent district list/table; never use color alone to imply severity.

## 6. Data record schema for backend handoff

```text
indicator_id, indicator_name, topic, value, unit, numerator, denominator,
population_age_range, geography_type, state, district, district_code,
boundary_vintage, reference_period_start, reference_period_end, data_year_type,
survey_or_admin_concept, source_publisher, source_title, source_url,
publication_date, source_edition, table_or_page, download_date,
methodology, uncertainty_or_sample_note, limitations, revision_status
```

The field guide also recommends preserving a file hash and original downloaded source file. Add them to the ingestion record so later revisions can be identified.

## 7. Source register status

The full 100-entry register is provided separately. It includes all exact starting URLs and the field guide's own description/navigation/search terms, plus source-by-source assessment of whether this pass located a Punjab measure, a method/context resource, or only a portal/landing page. A website visit is not equivalent to exhausting its reports or APIs. The indicator catalog records extracted observations and caveats; records marked needs-extraction are explicit backlog, not zero.

## 8. Additional verified data streams and reconciliation notes

- **Groundwater (2025):** CGWB reports Punjab's groundwater extraction stage at 156.36%, with annual extraction 26.27 BCM and annual extractable resource 16.80 BCM. These are state assessment values. The report also classifies 153 assessment units; unit classifications and state aggregates must not be mixed. [CGWB 2025 assessment](https://cgwb.gov.in/cgwbpnm/public/uploads/documents/17667464401940892842file.pdf)
- **School education (2024–25):** UDISE+ reports 27,281 schools, 5,908,507 enrolments, 273,130 teachers, pupil–teacher ratio 22, 2,431 single-teacher schools and 76,942 students in them. These are administrative counts for a school year. [UDISE+ report](https://dashboard.udiseplus.gov.in/report-new-v.6-demo2025/static/media/UDISE%2B2024_25_Booklet_existing.118ba29d4773e6372f72.pdf)
- **Higher education (2023–24):** AISHE's final report is released, and the ministry's parliamentary answer reports Punjab's gross enrolment ratio (18–23) as 30.8. A secondary news report gives 27.9 as the overall value, but a dataset reproduction identifies 27.9 as the male GER. This likely reflects a category mix-up; verify against the primary AISHE workbook before charting. [AISHE final report](https://aishe.gov.in/aishe-final-report/), [parliamentary answer quoting AISHE](https://sansad.in/getFile/annex/271/AU1953_hfNbFi.pdf?source=pqars#page=3)
- **Social assistance:** a 2026 Lok Sabha response reports Punjab's FY 2024–25 NSAP beneficiaries by pension category and 130,157 total; another official answer gives ₹22.88 crore released in FY 2024–25 and ₹10.94 crore in FY 2025–26 through 31 January 2026. These are scheme/administrative figures, not all state pensions or all eligible residents. [NSAP beneficiaries response](https://sansad.in/getFile/annex/265/AU2212_zVkyaO.pdf?source=pqars#page=2), [NSAP fund-release response](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/187/AU474_dzUtsh.pdf?source=pqals#page=4)
- **Agriculture insurance:** PMFBY has public year/season and state-wise dashboard views for coverage, premium and claim paid. A Punjab state observation must carry season, year, unit and extraction date; coverage is not a claim or proof of insured area without checking the field definition. [PMFBY dashboard](https://pmfby.gov.in/adminStatistics/dashboard?hl=en-IN)
- **Addiction services (FY 2025–26):** the latest DoSJE annual report adds a Punjab row with 7,951 beneficiary entries and separate scheme-fund lines of ₹3.00 crore for state government/prison facilities and ₹2.14 crore released to NGOs. Another ₹7.87 crore Mother Sanction/LoA figure appears in a separate table and must not be added to those lines. The beneficiary measure is not defined as unique people or a treatment outcome; publish only with the exact table title, fiscal period and definition. [DoSJE Annual Report 2025–26](https://socialjustice.gov.in/writereaddata/UploadFile/71441776233188.pdf)
- **Source variation:** An AISHE secondary reproduction appears to label the male GER (27.9) as the total, while the official answer gives overall GER 30.8; validate the category row in the primary workbook. Several government replies also reproduce NCRB or scheme counts that vary by report vintage. Source edition/table is part of the observation, not a footnote to discard. Resolve differences against primary tables before charting.

## 9. What remains before calling the research exhaustive

The 100-entry inventory is a coverage map, not proof that every report, downloadable file, API endpoint and time series on each domain has been mined. The next research tranche should retrieve and validate the source items flagged in the register, especially district-level environment/health/education data, scheme dashboard extracts, and direct primary tables behind conflicting official reproductions. For each extraction, retain exact table/page, download date, unit, geography, reference period and revision note. The site should identify these as pending instead of filling gaps with estimates.