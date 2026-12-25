from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

texts = ["refund my order", "money back please", "card was charged twice",
         "app crashes on login", "page shows an error", "cannot open the app"]
labels = ["billing", "billing", "billing", "bug", "bug", "bug"]

model = make_pipeline(TfidfVectorizer(), LogisticRegression())
model.fit(texts, labels)

print(model.predict(["the app shows an error", "refund the money"]))
# ['bug' 'billing']
