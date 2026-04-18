import chromadb
from embeddings import generate_embeddings
from utils import chunk_text

# Initialize ChromaDB client
client = chromadb.Client()
collection = client.create_collection("books")

def add_book_to_db(book):
    chunks = chunk_text(book["description"])
    embeddings = generate_embeddings(chunks)
    for i, emb in enumerate(embeddings):
        collection.add(
            documents=[chunks[i]],
            embeddings=[emb],
            ids=[f"{book['title']}_{i}"]
        )

def answer_question(question):
    q_emb = generate_embeddings([question])[0]
    results = collection.query(
        query_embeddings=[q_emb],
        n_results=3
    )
    context = " ".join(results["documents"][0])
    # Placeholder AI response
    return f"Based on the book context: {context}"