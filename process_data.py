import json
import re
import os

input_file = 'discord_questions_with_ai_answers.json'
output_file = 'data.json'

stop_words = {'this', 'that', 'with', 'from', 'your', 'have', 'what', 'when', 'where', 'how', 'why', 'who', 'the', 'and', 'for', 'are', 'you', 'can', 'not', 'but', 'all', 'any'}

with open(input_file, 'r', encoding='utf-8') as f:
    data = json.load(f)

formatted_data = []
for i, item in enumerate(data):
    text = (item['question'] + ' ' + item['answer']).lower()
    words = re.findall(r'\b\w+\b', text)
    
    keywords = []
    for w in words:
        if len(w) > 3 and w not in stop_words and len(keywords) < 10:
            if w not in keywords:
                keywords.append(w)
                
    formatted_data.append({
        'id': i + 1,
        'question': item['question'],
        'answer': item['answer'],
        'keywords': keywords
    })

with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(formatted_data, f, ensure_ascii=False, indent=2)

print(f"Successfully processed {len(formatted_data)} items.")
