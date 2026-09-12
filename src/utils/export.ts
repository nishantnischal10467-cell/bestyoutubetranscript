import type { YouTubeMetadata, TranscriptSegment, ExportFormat, AiSummary } from '../types/transcript';
import { formatSecondsToTimestamp } from './youtube';

export function generateExportContent(
  metadata: YouTubeMetadata,
  segments: TranscriptSegment[],
  format: ExportFormat,
  includeTimestamps: boolean = true,
  summary?: AiSummary
): { filename: string; content: string; mimeType: string } {
  const safeTitle = metadata.title.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 40);

  switch (format) {
    case 'txt': {
      let text = `TITLE: ${metadata.title}\nCHANNEL: ${metadata.channelTitle}\nURL: ${metadata.url}\n\n`;

      if (summary?.executiveSummary) {
        text += `=== EXECUTIVE SUMMARY ===\n${summary.executiveSummary}\n\n`;
        if (summary.studyNotes?.length) {
          text += `=== IN-DEPTH STUDY NOTES ===\n`;
          summary.studyNotes.forEach(n => {
            text += `\n[${n.topic}]\n` + (n.bulletPoints || []).map(b => `* ${b}`).join('\n') + '\n';
          });
          text += '\n';
        }
        text += `=== FULL TRANSCRIPT ===\n\n`;
      }

      text += segments.map(s => {
        const time = formatSecondsToTimestamp(s.start);
        const speaker = s.speaker ? `[${s.speaker}] ` : '';
        return includeTimestamps ? `[${time}] ${speaker}${s.text}` : `${speaker}${s.text}`;
      }).join('\n\n');

      return {
        filename: `${safeTitle}_transcript.txt`,
        content: text,
        mimeType: 'text/plain;charset=utf-8'
      };
    }

    case 'md': {
      let md = `# ${metadata.title}\n\n`;
      md += `**Channel:** ${metadata.channelTitle}  \n`;
      md += `**Duration:** ${metadata.duration}  \n`;
      md += `**URL:** [${metadata.url}](${metadata.url})\n\n`;

      if (summary?.executiveSummary) {
        md += `## ⚡ Executive Summary\n\n${summary.executiveSummary}\n\n`;

        if (summary.keyTakeaways?.length) {
          md += `### 🎯 Key Takeaways & Timestamps\n\n`;
          summary.keyTakeaways.forEach(t => {
            md += `- **[${t.timestamp}] ${t.title}**: ${t.detail}\n`;
          });
          md += '\n';
        }

        if (summary.studyNotes?.length) {
          md += `### 📚 In-Depth Study Notes\n\n`;
          summary.studyNotes.forEach(n => {
            md += `#### ${n.topic}\n`;
            (n.bulletPoints || []).forEach(b => {
              md += `- ${b}\n`;
            });
            md += '\n';
          });
        }

        md += `---\n\n`;
      }

      md += `## Transcript\n\n`;

      md += segments.map(s => {
        const time = formatSecondsToTimestamp(s.start);
        const speaker = s.speaker ? `**${s.speaker}:** ` : '';
        return includeTimestamps 
          ? `\`[${time}]\` ${speaker}${s.text}` 
          : `${speaker}${s.text}`;
      }).join('\n\n');

      return {
        filename: `${safeTitle}_transcript.md`,
        content: md,
        mimeType: 'text/markdown;charset=utf-8'
      };
    }

    case 'json': {
      const jsonData = {
        videoInfo: {
          id: metadata.id,
          title: metadata.title,
          channel: metadata.channelTitle,
          url: metadata.url,
          duration: metadata.duration
        },
        transcript: segments.map(s => ({
          start: s.start,
          duration: s.duration,
          timestamp: formatSecondsToTimestamp(s.start),
          speaker: s.speaker || null,
          text: s.text
        }))
      };

      return {
        filename: `${safeTitle}_transcript.json`,
        content: JSON.stringify(jsonData, null, 2),
        mimeType: 'application/json;charset=utf-8'
      };
    }

    case 'srt': {
      let srt = '';
      segments.forEach((s, idx) => {
        const startSrt = formatSrtTimestamp(s.start);
        const endSrt = formatSrtTimestamp(s.start + s.duration);
        const speaker = s.speaker ? `${s.speaker}: ` : '';
        srt += `${idx + 1}\n${startSrt} --> ${endSrt}\n${speaker}${s.text}\n\n`;
      });

      return {
        filename: `${safeTitle}_transcript.srt`,
        content: srt,
        mimeType: 'application/x-subrip;charset=utf-8'
      };
    }

    case 'vtt': {
      let vtt = 'WEBVTT\n\n';
      segments.forEach((s, idx) => {
        const startVtt = formatVttTimestamp(s.start);
        const endVtt = formatVttTimestamp(s.start + s.duration);
        const speaker = s.speaker ? `<v ${s.speaker}>` : '';
        vtt += `${idx + 1}\n${startVtt} --> ${endVtt}\n${speaker}${s.text}\n\n`;
      });

      return {
        filename: `${safeTitle}_transcript.vtt`,
        content: 'text/vtt;charset=utf-8',
        mimeType: 'text/vtt;charset=utf-8'
      };
    }

    case 'pdf':
    case 'docx': {
      // HTML representation for rich document export
      let docHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${escapeHtml(metadata.title)}</title>`;
      docHtml += `<style>
        body { font-family: system-ui, -apple-system, sans-serif; padding: 40px; color: #111; line-height: 1.6; max-width: 800px; margin: 0 auto; }
        h1 { font-size: 24px; border-bottom: 2px solid #0075de; padding-bottom: 10px; margin-bottom: 5px; }
        .meta { color: #555; font-size: 14px; margin-bottom: 30px; }
        .item { margin-bottom: 14px; }
        .time { font-family: monospace; font-size: 12px; background: #f0f0f0; padding: 2px 6px; border-radius: 4px; color: #0075de; margin-right: 8px; }
        .speaker { font-weight: 600; color: #333; margin-right: 6px; }
      </style></head><body>`;
      docHtml += `<h1>${escapeHtml(metadata.title)}</h1>`;
      docHtml += `<div class="meta"><strong>Channel:</strong> ${escapeHtml(metadata.channelTitle)} | <strong>Duration:</strong> ${metadata.duration} | <strong>Source:</strong> BestYouTubeTranscript.com</div>`;
      docHtml += `<div>`;
      segments.forEach(s => {
        const time = formatSecondsToTimestamp(s.start);
        const speaker = s.speaker ? `<span class="speaker">${escapeHtml(s.speaker)}:</span>` : '';
        docHtml += `<div class="item">${includeTimestamps ? `<span class="time">${time}</span>` : ''}${speaker}${escapeHtml(s.text)}</div>`;
      });
      docHtml += `</div></body></html>`;

      const ext = format === 'pdf' ? 'pdf' : 'docx';
      return {
        filename: `${safeTitle}_transcript.${ext}`,
        content: docHtml,
        mimeType: format === 'pdf' ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      };
    }
  }
}

function formatSrtTimestamp(seconds: number): string {
  const hrs = Math.floor(seconds / 3600).toString().padStart(2, '0');
  const mins = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  const millis = Math.floor((seconds % 1) * 1000).toString().padStart(3, '0');
  return `${hrs}:${mins}:${secs},${millis}`;
}

function formatVttTimestamp(seconds: number): string {
  const hrs = Math.floor(seconds / 3600).toString().padStart(2, '0');
  const mins = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  const millis = Math.floor((seconds % 1) * 1000).toString().padStart(3, '0');
  return `${hrs}:${mins}:${secs}.${millis}`;
}

function escapeHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function triggerDownload(filename: string, content: string, mimeType: string) {
  if (typeof window === 'undefined') return;

  let blob: Blob;
  if (filename.endsWith('.pdf') || filename.endsWith('.docx')) {
    // Open print window for PDF / DOCX HTML representation
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(content);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.print();
      }, 300);
      return;
    }
    blob = new Blob([content], { type: 'text/html;charset=utf-8' });
  } else {
    blob = new Blob([content], { type: mimeType });
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
