# Principles

SOURCE: Learning Domain-Driven Design (Vlad Khononov, O'Reilly 2022)
Full text: book_full_text.md

## P-01 Business model drives software model
- SOURCE: Ch1 p3; Ch2 p22-24; Preface pxxiii-xxiv
- The software design must align with its business domain.
- "Domain-driven design" = (business) domain-driven (software) design.
- DDD = strategic design (what/why) + tactical design (how).

## P-02 Effective communication is the central theme
- SOURCE: Ch2 printed p22-23
- ~70% of software projects are not delivered on time, on budget, or according to the client's
  requirements; the author glosses this as "the vast majority of software projects fail".
  Failure to grasp the business domain is the stated root cause.
- TRADITION flow (expert → analyst → engineer) loses domain knowledge at each hop (the "Telephone" game).
- DDD replaces translation with a shared language.
- SOURCE LOCATION: NEEDS EXTERNAL VERIFICATION — for the 70% figure itself.
  EVIDENCE: Introduction printed pxxiii says only "According to studies" and cites NO study.
  The statistic is uncited at source, so it must not be used as a load-bearing rule.

## P-03 Domain is SOURCE OF TRUTH; Screen is CONSUMER
- SOURCE: Ch6 p84-86; Ch7 p107; Ch8 p126-127; Ch10 p159
- The domain model is the strongly consistent source of truth.
- Screens, read models, projections are derived views — never the source.

## P-04 A model is a purposeful abstraction, not a copy of reality
- SOURCE: Ch2 printed p27-28
- "All models are wrong, but some are useful." — GEORGE BOX (statistician), quoted at printed p28.
- The same passage epigraphs Rebecca Wirfs-Brock (printed p27): "A model is a simplified
  representation of a thing or phenomenon that intentionally emphasizes certain aspects while
  ignoring others. Abstraction with a specific use in mind."
- And cites Edsger W. Dijkstra, "The Humble Programmer" (printed p28): the purpose of abstracting
  is not to be vague but to create a new semantic level in which one can be absolutely precise.
- A model intentionally emphasizes some aspects and ignores others.
- Effective model = just enough detail for its purpose.

## P-05 Let the business domain drive the design decision
- SOURCE: Ch10 p159, p166; Ch13 p210-212
- DDD is NOT about aggregates or value objects. It is about letting the business domain drive software design decisions.
- Heuristics, not hard rules. "It depends" is the correct answer to almost any SE question.

## P-06 Separate what is discovered from what is designed
- SOURCE: Ch3 p38-40, p46
- Subdomains are DISCOVERED (defined by business strategy).
- Bounded Contexts are DESIGNED (strategic design decision).
- Never confuse the two.

## P-07 Consistency boundary is the core invariant
- SOURCE: Ch6 p84, p87-88; Ch11 p174
- Only data inside an aggregate's boundary is strongly consistent.
- Everything outside is eventually consistent.
- "Need to modify multiple aggregates in one transaction" = wrong aggregate boundary.

## P-08 Complexity has two kinds: essential vs accidental
- SOURCE: Ch11 p180; Ch13 p203
- Essential complexity = inherent to the business domain → managed with DDD tools.
- Accidental complexity = caused by outdated design decisions → eliminate.
- Growth-driven complexity is accidental until proven otherwise.

## P-09 Pragmatism over dogma
- SOURCE: Ch5 p71-72; Ch13 p210
- Active record is not an "anemic model antipattern" — it is a tool. Wrong context = harm.
- DDD is not all-or-nothing. Apply what helps. "Undercover DDD" is valid.
- Cut corners where the business tolerates it; evaluate risks first.

## P-10 Cultivate the ubiquitous language continuously
- SOURCE: Ch2 p24-30; Ch12 p194-197
- UL is the language of the business — no technical jargon.
- One term = one meaning. No ambiguous terms. No synonyms.
- UL is ongoing: validate, evolve, reflect in code/docs/tests.
- Tools: wiki glossary (nouns), Gherkin tests (behavior), static analysis.