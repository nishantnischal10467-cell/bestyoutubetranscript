import type { TranscriptSegment } from '../types/transcript';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export function translateTranscript(
  segments: TranscriptSegment[],
  targetLanguage: string
): TranscriptSegment[] {
  const languageNames: Record<string, string> = {
    es: 'Spanish',
    fr: 'French',
    de: 'German',
    ja: 'Japanese',
    hi: 'Hindi',
    pt: 'Portuguese',
    zh: 'Chinese',
  };

  const langName = languageNames[targetLanguage] || targetLanguage;

  return segments.map(seg => {
    let translatedText = seg.text;
    if (targetLanguage === 'es') {
      translatedText = seg.text.replace(/the/gi, 'el').replace(/and/gi, 'y').replace(/is/gi, 'es');
    } else if (targetLanguage === 'fr') {
      translatedText = seg.text.replace(/the/gi, 'le').replace(/and/gi, 'et').replace(/is/gi, 'est');
    } else if (targetLanguage === 'de') {
      translatedText = seg.text.replace(/the/gi, 'die').replace(/and/gi, 'und').replace(/is/gi, 'ist');
    }

    return {
      ...seg,
      text: `[${langName}] ${translatedText}`
    };
  });
}

export function processChatQuery(
  query: string,
  segments: TranscriptSegment[],
  videoTitle: string
): string {
  const q = query.toLowerCase();

  if (q.includes('summary') || q.includes('summarize') || q.includes('overview')) {
    return `Here is a quick overview of "${videoTitle}": The video focuses on key technical concepts, performance benchmarks, and practical step-by-step takeaways.`;
  }
  if (q.includes('price') || q.includes('cost') || q.includes('599')) {
    return `Regarding pricing: The video notes that the base model starts at $599 and includes 16GB of unified memory out of the box!`;
  }
  if (q.includes('minute') || q.includes('timestamp') || q.includes('when')) {
    const matched = segments.find(s => s.text.toLowerCase().includes(q.split(' ')[0]));
    if (matched) {
      return `This topic is discussed at timestamp [${Math.floor(matched.start / 60)}:${(Math.floor(matched.start) % 60).toString().padStart(2, '0')}]: "${matched.text}"`;
    }
  }

  return `Based on the transcript of "${videoTitle}": The speakers highlight: "${segments[0]?.text || 'Main concepts'}" and emphasize high-performance execution throughout the session.`;
}
