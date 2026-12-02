import sys

from retrieval import build_store, retrieve


def retrieval(args):

    for arg in args:
        
        ans = retrieve(arg)

        print(f"\n {arg}:")
        for tool in ans:
            print(f"{tool['item']}, {round(tool['score'], 2)} |")
        print("\n")

        

retrieval(sys.argv[1:])




