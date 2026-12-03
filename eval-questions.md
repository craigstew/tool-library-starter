# Eval Questions — Neighbourhood Tool Library Assistant

A fixed set of test questions, answered and recorded after every meaningful change to the `/api/ask` endpoint. Re-run the *same* questions each time rather than swapping them out, so the before/after comparison is real — this is the same instinct as writing a test before the code it tests, applied to output that isn't a simple assert.

This file is filled in for real in Day 2's sprint (Task 6). What follows is the shape to fill in, not pre-written content. Run the questions with `server/scratch/run_evals.py` (also written in Day 2 Task 6).

## Question set

<!-- 6 to 8 questions. Include at least:
     - three about the tool catalogue (tools.py can answer them);
     - one asking when a tool that's out on loan is due back (needs loans.py:
       Day 3's retrieval can't answer it, Day 4's tool call can);
     - one that's ambiguous;
     - one that's out of scope entirely (Day 3 uses it to test the no-match case).
     Write "Good answer looks like" BEFORE running anything. -->

1. **Q:**
   What tools are available for drilling holes or driving screws?
   **Good answer looks like:**
   The Cordless Drill is available. It is an 18V cordless drill with two batteries and a charger, suitable for household drilling and driving screws. It is available to borrow for 7 days.

2. **Q:**
   Which garden tools are available to borrow?
   **Good answer looks like:**
   The Wheelbarrow and Leaf Blower are available. The Rototiller is currently unavailable.

3. **Q:**
   How many days can I borrow the cordless drill, and is it currently available?
   **Good answer looks like:**
   The Cordless Drill is available for a loan period of 7 days.

4. **Q:**
   Do you have any tools for cutting tiles or wood?
   **Good answer looks like:**
   Yes. The Tile Saw is suitable for cutting ceramic and porcelain tiles. The Circular Saw and Hand Saw can be used for cutting wood. All three are currently available.

5. **Q:**
   When is the pressure washer due back from its current loan?
   **Good answer looks like:**
   The system should retrieve the open loan record from loans.py and provide the actual due date. It should not guess if no due date is recorded.

6. **Q:**
   Can I borrow a saw?
   **Good answer looks like:**
   We have several types of saws, including a Hand Saw, Circular Saw, and Tile Saw. Which type would you like to borrow?

7. **Q:**
   What is the weather forecast for tomorrow?
   **Good answer looks like:**
   Sorry, I don't have access to weather information. I can only answer questions about the tool catalogue and loan records.

8. **Q:**
   Do you have a tool suitable for cleaning a patio, and is it available?
   **Good answer looks like:**
   Yes. The Pressure Washer is suitable for cleaning patios. However, it is currently unavailable.
## Run log

Every run starts with the same header line, so you always know which version of the code produced it:

`Run on <date> · commit <git rev-parse --short HEAD> · temperature <t>, top_p <p>`

Then, for each question: the answer, and a verdict of `good`, `vague`, `wrong` or `honest-unknown` (one line of reason for every `wrong`). From Day 3 on, also say whether it's **better, worse or the same** as the previous run, naming the fact that changed.

### Day 2 — baseline (ungrounded)
1. Q: What tools are available for drilling holes or driving screws?
   200: I can't see our current stock or catalogue, so I'm not able to list specific tools for you. I'd recommend asking a volunteer at the library—they can show you what drills and drivers we have available right now.

2. Q: Which garden tools are available to borrow?
   200: I can't check the current catalogue or stock levels, so I don't know which garden tools are available right now. Please ask a volunteer at the library, and they'll be happy to show you what's in stock.

3. Q: How many days can I borrow the cordless drill, and is it currently available?
   200: I can't check loan periods or current availability since I don't have access to the catalogue or stock records. Please ask a volunteer at the desk—they'll be able to tell you how long you can borrow the cordless drill and whether it's available right now.

4. Q: Do you have any tools for cutting tiles or wood?
   200: I can't check our current stock or catalogue, so I'm not sure what we have available right now. Please ask a volunteer at the library—they'll be able to tell you if we have tile cuttersor woodworking tools in.

5. Q: When is the pressure washer due back from its current loan?
   200: I can't check loan records or due dates, so I don't have that information. Please ask a volunteer at the library, and they'll be able to look it up for you.

6. Q: Can I borrow a saw?
   200: Yes, you can borrow a saw if you're a member and one is available. I can't check our current stock, so please ask a volunteer at the desk to see what we have on hand.

7. Q: What is the weather forecast for tomorrow?
   200: I'm not sure about the weather forecast! I can only help with questions about borrowing,returning, and looking after tools at the Neighbourhood Tool Library.

8. Q: Do you have a tool suitable for cleaning a patio, and is it available?
   200: I can't check our catalogue or current stock, so I'm not sure what patio cleaning tools we have or if any are available right now. Please ask a volunteer at the desk—they'll be able to help you find something suitable!

1. wrong
2. wrong
3. wrong
4. wrong
5. honest-unknown
6. vague
7. good
8. wrong


### Day 3 — grounded (RAG)

### Day 4 — tool-augmented

### Day 5 — hardened
