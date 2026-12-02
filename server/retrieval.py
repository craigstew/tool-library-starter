import math

from data.tools import tools
from llm import embed

def dot_product(a, b):
    total = 0
    for i in range(len(a)):
        total += a[i] * b[i]
    return total

def magnitude(vector):
    return math.sqrt(dot_product(vector, vector))

def cosine_similarity(a, b):
    return dot_product(a, b) / (magnitude(a) * magnitude(b))

def tool_to_text(tool):
    return (
        f"{tool['name']}: "
        f"Category: {tool['category']}, "
        f"{tool['description']}, "
        f"Loan period: {tool['loan_period_days']} days, "
        f"Available: {tool['available']}"
    )

store = []

def build_store():
    store.clear()
    for tool in tools:
        text = tool_to_text(tool)
        vector = embed(text)
        store.append({"tool": tool, "text": text, "vector": vector})
