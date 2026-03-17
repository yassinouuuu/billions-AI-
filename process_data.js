const fs = require('fs');
const path = require('path');

const inputFile = path.join(__dirname, 'discord_questions_with_ai_answers.json');
const outputFile = path.join(__dirname, 'data.json');

try {
  const rawData = fs.readFileSync(inputFile, 'utf8');
  const questionsList = JSON.parse(rawData);

  const formattedData = questionsList.map((item, index) => {
    // Basic keyword extraction: lowercase, remove punctuation, split, remove short words
    const text = (item.question + ' ' + item.answer).toLowerCase();
    const words = text.replace(/[.,/?<>"';:!@#$%^&*()_+-=]/g, ' ').split(/\s+/);
    
    // Simple filter for meaningful keywords (length > 3 and not generic stop words)
    const stopWords = ['this', 'that', 'with', 'from', 'your', 'have', 'what', 'when', 'where', 'how', 'why', 'who', 'the', 'and', 'for', 'are', 'you', 'can', 'not', 'but', 'all', 'any'];
    const keywords = [...new Set(words.filter(w => w.length > 3 && !stopWords.includes(w)))];

    return {
      id: index + 1,
      question: item.question,
      answer: item.answer,
      keywords: keywords.slice(0, 10) // Keep top 10 keywords max
    };
  });

  fs.writeFileSync(outputFile, JSON.stringify(formattedData, null, 2), 'utf8');
  console.log(`Successfully processed ${formattedData.length} items and saved to data.json`);
} catch (error) {
  console.error('Error processing data:', error);
}
