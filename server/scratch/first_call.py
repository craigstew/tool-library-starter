# server/scratch/<name>.py
# Run from the server/ folder with:  python -m scratch.<name>
import asyncio
import json
import sys

from dotenv import load_dotenv

from llm import send_message

load_dotenv()

SCOPING = """You are Neighbourhood Tool Library's assistant who shows the user a tool 
library's inventory and answer their questions about it. Be blunt and only reply in 2-3 sentances."""

SCOPING_HONESTY = """You are Neighbourhood Tool Library's assistant who shows the user a tool 
library's inventory and answer their questions about it. You are honest about what you 
know and don't know, and you don't make up answers. You can also use your own knowledge 
to answer questions about tools, but you should specifically refer back to the tools we have.
You should answer in five short sentances, with a maximum of two tool recommendations."""

SCOPING_HONESTY = """"""

async def main():

    messages = [
        {"role": "user", "content": "What tools do you have for cutting tile?"},
    ]
    reply = await send_message(system=SCOPING_HONESTY, messages=messages)
    print(json.dumps(reply))

try:
    asyncio.run(main())
except Exception as err:
    print(err)
    sys.exit(1)