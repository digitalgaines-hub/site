---
title: "Confidence Isn't the Question. Consequence Is."
summary: "AI should hand a decision to a person based on what is at stake, not only on how unsure the model is."
date: 2026-12-27
question: "Which decisions would you keep with a person, even if the AI were never wrong?"
image: /og/confidence-isnt-the-question.jpg
---

Most teams putting AI to work start with the same question: how sure does the model need to be before we let it act alone?

They pick a number. Above it, the AI goes ahead. Below it, a person steps in. It's easy to explain and easy to build.

I think it's the wrong place to start. A confidence score tells you how sure the model is. It says nothing about what happens if the model is wrong, and that's the part your customer lives with.

## Sure and wrong

Picture two decisions. In the first, the AI is 70 percent sure which folder a document belongs in. In the second, it's 97 percent sure a customer just asked to close an account.

Set the bar at 90 percent and the folder goes to a person, while the AI closes the account on its own.

That's backwards. If the folder is wrong, someone moves the document. If the account is wrong, a payment bounces and a customer spends the afternoon trying to get back something they never gave up. Even if that 97 percent holds up, a thousand closures leaves about thirty people in that spot.

## Four questions I ask first

1. Can we undo it?
2. Who feels it if we're wrong?
3. Does it touch money, access or protected data?
4. Will someone have to explain this decision later?

When the answers are mild, let the AI work, even when it's less than certain, and check a sample. When the answers are serious, a person decides, even when the AI is certain.

## How this works in my own process

I run an engineering process where AI does the building. A person scopes each request and approves it before the AI starts.

Some decisions never go to the AI at all: production, spending, permissions, and how protected data is handled. Its confidence doesn't matter there. The AI can be completely right about a production change and it still waits, because somebody has to own the result.

It works the other way too. Routine changes move forward after an automated review, and we validate the work before it goes live. If I asked people to approve every small step, they'd stop reading what they approve. A sign-off nobody reads protects no one.

## Where confidence still helps

I haven't thrown the score away. It's useful for sorting a queue, choosing what to sample, and noticing when a request is unclear. When that happens, the AI should stop and ask.

I just don't treat a high score as permission.

## Start with the list

Before you tune a threshold, write down the decisions that stay with people no matter what the model says. Keep the list short enough to remember.

Then write it with the people who live with the results: the agent on the phone, the compliance lead, the supervisor who takes the angry call. They know which mistakes are cheap and which ones aren't.

That's also how AI gets adopted. People will work with a system once they know where it stops.
