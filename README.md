# Shree Narayan Vidhyalay (SNV)

**Big Dreams Need Personal Attention.**

Official website of **Shree Narayan Vidhyalay**, an English-medium school on Waghodia Road, Vadodara. Nursery to Std 12 (Science, Commerce and Arts), established 1974.

📍 Near Gurukul Char Rasta, Waghodia-Dabhoi Ring Road, Vadodara
📞 95375 75959 (call or WhatsApp)
📷 [@shreenarayan.vidhyalay](https://instagram.com/shreenarayan.vidhyalay)

---

## What the site covers

A single-page experience that walks parents through who the school is, how it teaches, and how to get a seat.

| Section | What parents see |
|---|---|
| **Hero** | The school crest rendered as a live particle sculpture that morphs into the admissions announcement, with a one-tap call number |
| **Admissions marquee and edge tab** | A running "Admissions Open" ribbon and a slide-out docket with call and WhatsApp buttons, always one tap away |
| **01 · Legacy** | Vision, mission, numbers (51+ years, max 20 students per class in Std 1–8, max 25 in Std 9–12) and the trustees and principal |
| **02 · Academics** | Every stage: Early Years, Std 1–8, Std 9–10 board prep, and Std 11–12 Science, Commerce and Arts |
| **03 · Why Choose Us** | The two-session day with remedial support, which is how the school delivers complete learning without outside tuition |
| **04 · SNET 2027** | Entrance and scholarship test on **3rd January 2027**, with a live countdown, up to 100% scholarship, and WhatsApp registration |
| **05 · Facilities** | Science labs, computer lab, library, AC smart classrooms, CCTV, GPS-tracked transport, hygienic canteen |
| **06 · The Deal Room** | The Commerce stream's signature investor-pitch showcase |
| **07 · Admissions and Contact** | Address, phone, WhatsApp, map and Instagram |

---

## Admissions 2027–28

- **Admissions open from 1st December 2026**
- **Early Bird concession** on fees for Nursery to Std 5, valid till 31st December 2026
- Classes: Nursery and Pre-Primary, Std 1–8, Std 9–10 (Boards), Std 11–12 (Science, Commerce, Arts)
- **SNET 2027** (Shree Narayan Entrance Test) on 3rd January 2027 for Std 6–8, Std 9, and Std 11 Science and Commerce. A higher score earns a higher scholarship, up to 100% of school fees, and the top 5 rank holders in each class get an extra joining benefit.

The admissions banner, marquee, hero tag and edge tab all update automatically from a single config file. No code changes are needed for a new campaign.

---

## The SNV approach

**Two sessions, no tuition, complete learning.**

| Session | Time | Purpose |
|---|---|---|
| Core Teaching | 7:30 AM – 12:30 PM | Concepts explained by subject experts. Std 1–5 finish their day here. |
| Guided Practice | 1:00 PM – 3:00 PM | Supervised revision and problem-solving inside school. |
| Remedial and Mastery | 3:15 PM – 5:00 PM | One-on-one doubt solving and board preparation. |

Std 9–10 follow a slightly adjusted schedule (practice 1:00–2:30 PM, remedial 2:45–5:00 PM).

**Streams after Std 10**
- **Science:** Group A (Maths) for JEE and GUJCET, Group B (Biology) for NEET, both integrated into school hours
- **Commerce:** CA, CS, CMA, IPMAT and BBA guidance, plus The Deal Room
- **Arts:** Humanities with mentorship for civil services, law and creative careers

---

## Leadership

- **Managing Trustee:** Parmar Jitendrakumar
- **Principal:** Shah Dharmeshkumar

---

## Updating the site

**Admissions dates and phone number:** edit `snv-site/lib/admissions.ts`. Change `openDate` (and optionally `endDate`). Every banner and label follows. The notice hides itself after `endDate`.

**SNET date:** edit the countdown date in `snv-site/components/SNESTSection.tsx`.

**Text and numbers:** each section lives in its own file under `snv-site/components/`.

For setup and deployment details, see [`snv-site/README.md`](./snv-site/README.md).