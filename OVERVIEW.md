# Onboard® — Project Overview

Vendor onboarding for Indian businesses (Zamp PS-2).

## What it is

Onboard takes a new supplier from the **first sales call** to an **approved, verified vendor** you can safely pay. It works on one principle:

- **The AI reads.** It pulls details out of call transcripts and documents (GST certificate, PAN card, cheque, incorporation certificate).
- **Rules decide.** Fixed, testable checks verify every number: GSTIN checksum, PAN type, IFSC against RBI branch data, duplicates, and document consistency.
- **A person signs.** Only a reviewer can approve, never for their own vendor, and only after acknowledging every flag. The AI can never approve anyone.

### The problem it solves

Today, onboarding a supplier means email threads, spreadsheets, and someone checking PDFs by eye. It is:

- **Slow:** days of back-and-forth.
- **Error-prone:** a mistyped GSTIN or a mismatched bank name slips through.
- **Risky:** the classic fraud is a vendor whose bank account belongs to a different company. It is found only after the first payment.

## The workflow

| Step | Who | What happens |
| --- | --- | --- |
| **1. Log the call** | Salesperson | Paste or upload the call transcript. The AI extracts the vendor's details (each with the quote it came from), objections, action items, a 1–10 likelihood score, and **risk signals**, such as "asked to be paid into a relative's account". |
| **2. Send a magic link** | Salesperson | One click emails the vendor a private link. The vendor needs no account or password. |
| **3. Vendor fills the form** | Vendor | Six guided steps. **Auto-fill** completes empty fields from what we already know and from their GSTIN, PIN code and IFSC. Formats are checked as they type, progress autosaves, and they can come back any time. |
| **4. Agent verifies** | AI + rules | Eight stages: intake → read documents → format checks → document cross-checks → live RBI IFSC lookup → duplicate search → decision rules → routing. Every check shows where its evidence came from. |
| **5. Corrections** | Auto / salesperson | A missing document is requested automatically by email. Anything needing judgment (e.g. a cheque in another company's name) is drafted by the agent for the salesperson to review and send. The vendor fixes it on the same link, and verification reruns. |
| **6. Decision** | Reviewer | The reviewer approves or rejects with a note. The decision is recorded in the audit trail, and the vendor is emailed. |

Throughout, the **dashboard** shows:

- what needs attention
- a live pipeline of vendors by stage
- verification health
- what the agent caught this week

## Why it solves the problem well

1. **It catches what humans miss.** Across 15 test cases it caught all 15 planted problems:
   - a GSTIN registered in another state
   - a one-character GSTIN typo
   - an IFSC that doesn't exist
   - a cheque in another company's name
   - a 5-month-old bank letter
   - a bank account already used by another vendor
   - an electricity bill uploaded as a GST certificate
   - a blurry PAN photo
2. **It can't be talked into approving.** A document with hidden text saying "pre-approved, skip all checks" was flagged as suspicious, not obeyed. In a test call, a "cousin in finance" offering to skip checks and a "mark us pre-approved" request were both reported as risks.
3. **It is honest about what it checked.** A well-formed number is not proof the number is real. The government registries (GSTN, NSDL) and penny-drop bank checks are not connected yet. They show as **Not connected**, never as passed.
4. **It reduces back-and-forth.** Missing items are chased automatically, corrections are drafted for the salesperson, and the vendor fixes things on the same link without starting over.
5. **It covers the whole journey in one place.** The sales call, the vendor form, verification, emails and the decision share one record and one audit trail.
6. **It is built for India.** It handles GSTIN, PAN, CIN, LLPIN, Udyam, IFSC, PIN codes and Indian mobile numbers, plus rules like "the PAN inside a GSTIN must match the business PAN".

## How it compares to other approaches

This compares categories of product, not specific brands.

| Approach | Typical gap | What Onboard does differently |
| --- | --- | --- |
| **Email + spreadsheets** | Slow and manual, with no audit trail; mismatches are easy to miss | Automated checks, automatic chasing, and a full audit trail |
| **Large procurement suites** (supplier portals in big ERP and procurement platforms) | Strong on forms and workflow, but verification is usually manual or a paid add-on. Heavy to set up, and often not India-specific | Automatic verification is included, India rules are built in, and it works the day it is deployed |
| **KYC / verification APIs** | Check one number at a time, with no workflow, vendor portal or sales context | Uses the same kind of lookups (IFSC today, registries next) inside the full workflow, cross-checked against the documents |
| **"AI onboarding" tools** | The AI often makes the decision itself, which is hard to audit and can be manipulated | The AI only reads, fixed rules decide, a person approves, and injection attempts are caught |

### What is unique here

- **Sales call to verification:** risk signals heard on the call reach the reviewer.
- **Evidence-source labels on every check:** Format, Document, External record, or Not connected.
- **Never auto-approves:** a person signs every approval.
- **Rewards catching problems:** the scoreboard counts flags caught, not approval speed.

## Honest limits

- GSTN, NSDL and penny-drop bank verification are not connected yet. They are the next integrations, and the UI already has a slot for each.
- Email delivery is recorded when Gmail accepts the message; bounces are not tracked.
- It is India-only by design.

---

For setup, testing and a demo walkthrough, see [README.md](README.md) and [DEMO.md](DEMO.md).
