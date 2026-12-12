# Pricing With Confidence (Without Guessing From the Next Table)

Pricing is the part of market life that keeps people up at night. You want to be fair to your customers, fair to yourself, and competitive enough that people actually buy. That is a lot to hold in your head while you are also trying to remember whether you packed the card reader.

Many vendors solve this by looking at the booth next door and copying a number. Sometimes that works. Often it does not, because the neighbor may be selling a different size, counting their labor differently, or quietly losing money. Copying a price is like copying a stranger's lunch order: it might be fine, but it was not designed for you.

This chapter gives you a calm, repeatable way to set prices. You will build a simple cost picture, choose a price that fits your market, write it down on a printable price sheet, and review it once a month. AI can help you check your math and find clearer words. It cannot know your costs or your community, so the final decision stays with you.

## Start with what a batch actually costs

You do not need accounting software to understand your costs. You need a piece of paper and a few categories. Pick one product you sell often, such as a batch of jam or a tray of cinnamon rolls, and write down the following:

- Ingredients: the actual amount you spent for the batch, not the price of the whole bag.
- Packaging: jars, lids, labels, bags, boxes, or paper.
- Market fees: your booth fee divided across the products you expect to sell.
- Labor: the hours you spent making, cleaning, labeling, and packing, multiplied by an hourly rate you would be glad to earn.
- Transport: fuel, parking, and any tolls, divided across the market's products.
- Waste: the cost of items that do not sell, break, or get sampled.
- Equipment: a small set-aside for wear on tents, coolers, and scales. A few dollars per market is enough at first.

Here is a realistic example. A jam maker makes a 24-jar batch. Ingredients cost $30. Jars, lids, and labels cost $21. The booth fee is $25, and the jam is about half of what she sells, so $12.50 of the fee belongs to this batch. She spends three hours on the batch at $18 an hour, which is $54. Transport for the market is $6, and she allocates $3 to this batch. She expects one jar to be sampled or damaged, at about $2.25. Her equipment set-aside is $3.

Add those numbers: $30 + $21 + $12.50 + $54 + $6 + $3 + $2.25 + $3 = $131.75. Divide by the 23 jars she expects to sell, and the full cost per jar is about $5.73. If she charges $9, she covers the full cost and leaves roughly $3.27 per jar before taxes and other overhead. If she charges $7, she may still be covering cash costs but paying herself less than she intended.

This is why the labor line matters. Many home food makers leave labor out because it feels awkward to pay themselves. But your time is the reason the product exists. You can choose to pay yourself less while you are growing, but you should make that choice on purpose, not by accident.

## Cash cost versus full cost

It helps to know two numbers for each product.

The cash cost is what you actually pay out for ingredients, packaging, fees, and transport. It tells you the floor: below this, you are losing money in the short term.

The full cost adds a fair wage for your time and a set-aside for equipment and waste. It tells you what a sustainable price looks like.

You might price at full cost for retail markets and accept a thinner margin for wholesale or a bulk deal. That is a business decision, not a moral one. Write it down so you remember why you chose it.

## Choose a price that fits your market

Cost gives you a floor. The market gives you a range. To find the range, walk your market before the opening bell and make notes, not judgments. What are comparable items selling for? What size are they? Are they packaged the same way? Is the booth busy because of price, presentation, or a long-standing relationship?

Do not copy a number. Instead, find the range and decide where you want to sit. A few honest positions:

- Lower than the range: you are competing on price. This works only if your costs are genuinely lower or you are deliberately buying market share. It is hard to move up later.
- Middle of the range: the safest starting point for most small vendors. You compete on quality, consistency, and friendliness.
- Higher than the range: you need a visible reason. Better packaging, a special variety, certified practices, or a loyal following can justify it. A higher price without a reason invites doubt.

Whatever you choose, put the unit on the sign. A $9 jar and a $9 half-jar are not the same offer. Consistency across your table builds trust; a customer who sees confusing units starts doing math instead of shopping.

## Make the price sheet do the remembering

A printable price sheet is not just a sign. It is a record. Use one sheet per market or per season, with columns for item, unit, price, and notes. Write the date at the top. When a price changes, write the new price and the date instead of erasing the old one. At the end of the season, you will have a real history of what you charged and when.

Keep a second section for bundles. A bundle is a gentle way to raise the average sale without raising every price. "Any three jams for $24" is easy to understand, and it helps a customer who was going to buy two. Do the math before you advertise it: if three jars at $9 would be $27, a $24 bundle gives away $3. Is the extra volume worth it? Usually yes if the bundle uses stock you want to move. Usually no if it trains regulars to wait for a discount.

The [printable price sheet](../templates/price-sheet.html) in this guide is designed to be filled in by hand or typed into before printing. It has space for the market name, date, item, unit, price, and a short note, plus a batch cost worksheet on the second page. Print a few copies and keep one in your market binder.

## A few pricing habits that pay off

- Round to friendly numbers. $6.50 and $9 are easier to handle than $6.37 and $9.12. Friendly prices speed up cash transactions and reduce mistakes.
- Price your best seller first. Know the number without looking it up. It is the item you will be asked about most.
- Use a anchor. If you sell a large and a small size, the large one can make the small one feel approachable. Just make sure both are honestly priced.
- Do not fake a discount. A crossed-out price that was never real is a quick way to lose trust in a small community.
- Raise prices with a note, not an apology. "Prices updated for the new season" is enough. You do not owe a paragraph.
- Keep a regulars' grace period if you want one. You can honor an old price for a week or two, but decide in advance and write it down.

## Where AI helps, and where it does not

AI is useful for three pricing tasks: checking your arithmetic, explaining a price in plain language, and turning your sales notes into a short review. It is not useful for telling you what your time is worth, what your customers can afford, or what your market will bear. Those are local, human questions.

A prompt for checking the math:

```text
I am pricing a batch of [product]. Here are my costs:
Ingredients: [amount]
Packaging: [amount]
Market fee allocated to this batch: [amount]
Labor: [hours] hours at [rate] per hour
Transport allocated: [amount]
Expected waste: [amount]
Equipment set-aside: [amount]
Expected sellable units: [number]

Calculate the full cost per unit, the cash cost per unit (everything except labor and the equipment set-aside), and show the math step by step. Then show what I would keep per unit at three candidate prices: [price 1], [price 2], [price 3]. Do not recommend a price; just show the numbers.
```

A prompt for clearer price language:

```text
Rewrite these prices for a market price board. Use the exact prices and units I give you. Keep it plain and warm, with no hype. If a bundle is confusing, show the per-item value next to it.
Prices: [list]
```

A prompt for a monthly review:

```text
Here are my sales notes for four market days. Summarize which items sold out, which did not, and which bundles were mentioned. Point out any price that seems out of line with the others. Do not invent data. End with three questions I should ask myself before changing a price.
Notes: [paste notes]
```

When AI gives you a number, check it against your own sheet. When it gives you a sentence, read it aloud. If it sounds like a sales pitch instead of you, change it.

## A simple monthly review

Once a month, set aside twenty minutes. Open your price sheet and your sales notes. Ask:

1. Which item sold out before noon, and did I underprice it?
2. Which item did I bring home most often, and was the price the reason?
3. Did any bundle help, or did it just reduce my margin?
4. Did my costs change since last month?
5. Is there one price I can test next market?

Change one thing at a time. If you change the price, the sign, and the packaging on the same day, you will not know what worked. Small, recorded experiments are how a market business becomes predictable.

## A fictional example: from guessing to knowing

Nadia sells focaccia and small jars of chili crisp. For two years she charged $8 for a focaccia and $7 for a jar, because that is what the baker two booths down charged. She was busy but never felt like she was making money.

She built a cost sheet for one focaccia tray. Ingredients were $6, packaging $2, booth fee share $8, labor 1.5 hours at $20 ($30), transport $4, waste $2, and equipment $2. Full cost was $54 for 10 pieces, or $5.40 each. At $8, she was keeping $2.60 per piece before taxes. The chili crisp cost $4.10 per jar all-in and sold for $7, leaving $2.90.

Nadia raised focaccia to $9 and chili crisp to $8, added a "focaccia + chili crisp" bundle for $15, and put the units clearly on the sign. Some regulars noticed. Most did not blink. Her average sale went up, and she finally knew why. She also started writing down sell-outs, which showed her that the rosemary focaccia consistently sold out by 10:30, so she made one extra tray.

Nothing dramatic happened. That is the point. Pricing confidence is built from small, honest numbers and a sign that makes the offer easy to understand.

## Your next step

Pick one product. Fill in the cost categories. Calculate the full cost per unit. Compare it with your current price. If the number surprises you, do not panic and do not change everything at once. Write down one experiment for the next market, put the new price on a clean price sheet, and see what happens.

Before you use words like "organic", "gluten-free", or "no spray" on a price card, confirm the rules with your market organizer and local health department. The next chapter covers market day and weather, because even a perfect price needs a plan for rain, heat, and wind.
