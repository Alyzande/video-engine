Look it up, then answer.

A university adds a chatbot for student questions. Ask how late you can ask to defer an exam, and a plain language model guesses: it has never seen this university's rules, but it answers fluently anyway.

→ Retrieval-augmented generation (RAG): before answering, look up the relevant passages in the university's own handbook and give them to the model with the question
→ Prepare: split the handbook into chunks (a paragraph or so) and turn each into an embedding, a vector that captures what it's about. Similar topics sit close together
→ Retrieve: embed the question the same way and find the closest chunks. The best match here (similarity 0.87) is the section on deferring exams
→ Generate: the model gets the question, the top chunks and an instruction: answer only from these passages and cite the section. The answer is now the actual rule, with a source to check
→ Why it helps: up to date (edit the handbook, no retraining), works on private documents, and every answer can point to its source
→ Watch out: if retrieval brings back the wrong passage, the answer is wrong just as confidently (a question about resit fees pulls back the library-fines section). Test retrieval on its own with known questions (4 of 5 here), and let the system say "I couldn't find that" when nothing scores above a cut-off

Illustrative: the handbook, the map of meaning, the similarity scores and the chatbot's answers are made up for this video.

#MachineLearning #LLM #RAG #GenerativeAI #LanguageModels #MLEngineering #Apprenticeship
