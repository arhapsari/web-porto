---
title: How many kinds of customer are there?
summary: Grouping 5,422 mutual fund investors to decide who should hear about government bonds, and what I got wrong the first time.
type: analysis
year: 2022
context: RevoU Full Stack Data Analytics, course project
tools:
  - Python
  - pandas
  - scikit-learn
  - seaborn
repo: https://github.com/arhapsari/Customer-Clustering-Assignment
order: 1
noticeTitle: Some results in the notebooks are maybe incorrect
noticeText: They are kept as submitted. As I read through it again, my latest thoughts are under “What I would change”.
draft: false
---

## The question

A mutual fund platform wants to offer government bonds to its customers. Who should it talk to, and what should it say to them?

The course supplied customer profiles, daily fund balances for August to October 2021, and a record of who ordered bonds in September. I cleaned the data, grouped the customers with K-means, then trained a logistic regression to predict who would order bonds.

## What I found

Two groups gave the simplest useful picture. The elbow chart bends most sharply at two, and two groups are easy for a marketing team to act on.

[chart: groups]

| | Investment newbies | Established earners |
| --- | --- | --- |
| Customers | 3,397 | 2,025 |
| Largest age group | 20–29 (75%) | 30–39 (45%) |
| Most common job | Student (73%) | Private-sector employee (46%) |
| Most common income | Below Rp 10 million (65%) | Rp 50–100 million (44%) |

## What I recommended

- **Investment newbies:** run a class on investment types and risks, with vouchers for people who attend, and introduce the product on social media.
- **Established earners:** explain how government bonds differ from the bond funds they may already know, and reward referrals and first purchases.

## How well the bond model did

I tested the model on 1,656 customers it had not seen. It found all 708 people who ordered bonds, but it also flagged 551 who did not. That is 56% precision and 67% accuracy. Predicting "no order" for everyone would have been right 57% of the time.

So the model is useful for not missing buyers, but too generous to target a small campaign.

## What I would change

I came back to this project later and checked it as if someone else had written it. The notebooks are still as I submitted them, so these are the corrections.

### The age labels were one step off

My code labelled ages 20–29 as "Under 20s" and 30–39 as "20–30 years". The real under-20s got no label at all. I had named the second group "Successful Gen Z", but its largest age group is people in their thirties. The table above uses the correct ages and a new name.

### The final prediction does not hold

The notebook ends by saying that 885 customers will buy the next bond offering. That number is wrong. Scores were matched to the wrong customers when I joined two tables, the cut-off was not the top 30% I intended, and the 885 are people who had already ordered in September. I would keep the customer ID with every score and test on a later month.

### I read the model without checking scale

I wrote that women and private-sector employees were more likely to buy. The inputs were on very different scales, from 0 or 1 up to millions of rupiah, and the weights for gender and job were close to zero. The model relied on fund balances. I would standardize the inputs before comparing them.

### Two groups was a choice, not a proof

Ten clusters scored slightly higher than two, 0.308 against 0.292, and both scores are low. The groups overlap. They also mostly reflect who people are, not how they invest, because yes-or-no columns such as job and gender outweighed the transaction data. Next time I would group people by investing behavior first, then describe who they are.

[chart: silhouette]
