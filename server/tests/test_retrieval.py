import pytest
from retrieval import cosine_similarity, dot_product, magnitude

def test_one():
    assert dot_product([3, 4], [6, 8]) == pytest.approx(50)

def test_two():
    assert magnitude([3, 4]) == pytest.approx(5)

def test_three():
    assert cosine_similarity([1, 0], [0, 1]) == pytest.approx(0)

def test_four():
    assert cosine_similarity([1, 0], [-1, 0]) == pytest.approx(-1)

def test_five():
    assert cosine_similarity([3, 4], [6, 8]) == pytest.approx(1)

def test_six():
    assert cosine_similarity([1, 2], [3, 4]) == pytest.approx(
        cosine_similarity([3, 4], [1, 2])
    )
