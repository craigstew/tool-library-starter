import sys

from retrieval import build_store, retrieve


def main(questions):
    build_store()

    for question in questions:
        results = retrieve(question, k=3)
        matches = " | ".join(
            f"{result['item']} {result['score']:.2f}"
            for result in results
        )
        print(f"{question}\n  -> {matches}")


if __name__ == "__main__":
    main(sys.argv[1:])











