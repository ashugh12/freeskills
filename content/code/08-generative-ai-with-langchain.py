# Uses a fake model, so it runs without an API key.
from langchain_core.language_models import FakeListChatModel
from langchain_core.output_parsers import JsonOutputParser
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages([
    ("system", "Extract the ticket as JSON with keys: product, urgency."),
    ("user", "{ticket}"),
])
model = FakeListChatModel(responses=['{"product": "billing", "urgency": "high"}'])

chain = prompt | model | JsonOutputParser()
print(chain.invoke({"ticket": "I was charged twice, fix this today!"}))
# {'product': 'billing', 'urgency': 'high'}
