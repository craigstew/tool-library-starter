## 1. Polish pass

|   # | Edge case                                                                                                                                                          | How I tested it       | Before (what actually happened) | After |
| --: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- | ------------------------------- | ----- |
|   1 | Empty or whitespace-only question                                                                                                                                  |                       |                                 |       |
|   2 | Very long question (paste approximately 20,000 characters)                                                                                                         |                       |                                 |       |
|   3 | `question` missing from the request body, or not a string                                                                                                          | curl / Thunder Client |                                 |       |
|   4 | Out-of-scope question (e.g. "What's the weather in Leeds?")                                                                                                        |                       |                                 |       |
|   5 | Question in another language (e.g. "¿Está disponible el taladro?")                                                                                                 |                       |                                 |       |
|   6 | `lookup_tool` asked for a tool that doesn't exist (ID `999`). Check the logs for a call; if the model never makes one, call `lookup_tool(999)` directly in Python. |                       |                                 |       |
|   7 | Question about several tools at once (e.g. "Are the drill, the saw and the ladder available right now?")                                                           |                       |                                 |       |
|   8 | LLM API unavailable (temporarily change `LLM_API_KEY` in `.env` to an invalid value)                                                                               |                       |                                 |       |
|   9 | Server stops halfway through a streamed answer                                                                                                                     |                       |                                 |       |
|  10 | Clicking Send twice quickly, or sending another question while the response is still streaming                                                                     |                       |                                 |       |

1. Used curl with an empty question and whitespace
   Server returned HTTP 400 with a clear message: "Please send a question as a non-empty string."
   Already sensible. Validation prevents empty questions reaching the AI.

2. Generated long.json using Python and sent it using curl
   Server returned HTTP 400 with the message: "Please keep your question under 500 characters."
   Already sensible. The 500-character validation prevents oversized questions reaching the AI.

3. Used curl to send {}, {"question": 123} and {"question": null}
   All three returned HTTP 400 with {"detail":"Bad request"}.
   Already sensible. Pydantic validation rejects missing and invalid question values before processing.

4. Used curl to ask "What is the weather in Leeds?"
   Assistant replied that it didn't have information about that in the Tool Library records.
   Already sensible. The relevance threshold correctly identifies questions outside the available data.

5. Used curl to ask "¿Está disponible el taladro?"
   Assistant returned the standard "I don't have information" response.
   Safe fallback already works, but multilingual understanding could be improved during prompt polishing.

6. Asked chatbot about tool 999, checked server logs, then directly called lookup_tool(999) in Python
   Chatbot gave a sensible response but didn't call lookup_tool. Direct Python test returned {'error': 'No tool found with id 999.'}.
   Function already handles nonexistent IDs safely. Model did not trigger the lookup, so tool-calling behaviour may need improvement.

7. Used curl to ask about the drill, saw and ladder
   Server returned HTTP 502 with a friendly error. Backend log showed MalformedReplyError: The model returned an empty reply.
   Needs investigation. Backend catches the empty model response, but multi-tool questions are not handled successfully.

## 2. OWASP findings

## 3. Fix log

## 4. Production-trust statement

## 5. Demo plan
