# GLOSSARY — Project Terms

> **For agents:** This glossary defines the project's ubiquitous language.
> Use these exact terms in your code, comments, and communication.

---

## Business Domain Terms

| Term | Definition |
|------|------------|
| CTSE | Clinical Trial Search Engine. |
| CRO | Contract Research Organization — a company hired by pharma to manage clinical trials. |
| Clinical Site | Hospitals, academic centers, or clinics capable of conducting research. |
| Researcher | Clinical investigators and medical staff conducting clinical trials. |
| SNOMED CT | Systematized Nomenclature of Medicine Clinical Terms — a standardized medical coding system. |
| ICH E6 GCP | International Council for Harmonisation Good Clinical Practice guidelines. |
| 21 CFR Part 11 | FDA regulation governing electronic records and signatures in clinical trials. |

## Project-Specific Technical Terms

| Term | Definition |
|------|------------|
| Semantic Parsing | Translating natural language queries into medical codes (SNOMED). |
| Precision Lab | The "Creative North Star" for the UI, blending scientific rigor with editorial clarity. |
| High-End Editorial | UI design style emphasizing intentional asymmetry and tonal depth over standard grid/lines. |
| Glassmorphism | Use of 80% opacity and backdrop-blur for floating UI elements. |
| Surface Layering | Defining hierarchy through background lightness delta (low, lowest, base) rather than borders. |

## Acronyms and Abbreviations

| Acronym | Meaning |
|---------|---------|
| CTSE    | Clinical Trial Search Engine |
| CRO     | Contract Research Organization |
| SNOMED  | Systematized Nomenclature of Medicine |
| WCAG    | Web Content Accessibility Guidelines |

## Terms to Avoid

| Avoid | Use instead | Reason |
|-------|-------------|--------|
| Border | Surface Tier Change / Tonal Layering | Design system prohibits 1px borders for layout. |
| Divider | Background Shift | Lists should be distinguished by tonal shifts, not lines. |
| Red | Tertiary (Teal) | Calming, trustworthy palette preferred over alert red for non-critical errors. |
| Black | On-Surface | Design system uses soft black (#191c1d) for readability. |
