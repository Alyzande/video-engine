Teach it, or tell it?

A media company wants a language model to suggest headlines in its house style: short, active, no puns on serious stories. Out of the box, the headlines are accurate but don't sound like the paper.

→ Prompting means telling: put the style rules in the request. The model's weights don't change, and you can change the prompt in minutes
→ Showing beats describing: add a handful of past headlines as examples. In this illustration, editors accept 61% of suggestions, against 38% with instructions alone
→ Fine-tuning means teaching: train further on thousands of article–headline pairs. The weights change, the style is built in, the prompt can be short (78% accepted here)
→ The trade-offs: prompting needs no training data, but long prompts cost more every time (1,150 tokens a request with examples against 200 after fine-tuning). Fine-tuning needs clean data, a training run, and retraining for every style change
→ Start with prompts and examples. Fine-tune for a consistent style or format at high volume. For facts, like today's news, look them up and put them in the prompt
→ Watch out: fine-tuning copies whatever is in the examples, mistakes included. Clean them first, and keep editors checking before anything is published

Illustrative figures: the acceptance rates and token counts are made up to show the shape of the trade-off, not results from an experiment.

#MachineLearning #GenerativeAI #LLM #FineTuning #PromptEngineering #MLEngineering #Apprenticeship
