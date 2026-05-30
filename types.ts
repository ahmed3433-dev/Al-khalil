export interface Tafila {
  name: string; // e.g., "فعولن"
  symbol: string; // e.g., "//0/0"
  original: string; // The part of the verse corresponding to this tafila
  phoneticPart: string; // The phonetic writing for this specific part
}

export interface Hemistich {
  text: string; // Original text
  phonetic: string; // Kitaba Arudiya (e.g., أبيتنن)
  pattern: string; // Binary pattern (110110) or (/o//o)
  tafilat: Tafila[];
}

export interface Verse {
  first: Hemistich;
  second?: Hemistich; // Second hemistich is optional (for single line fragments)
}

export interface AnalysisResult {
  meter: string; // Bahr name
  summary: string; // Brief description or notes
  verses: Verse[];
}

export interface AnalyzeRequest {
  text: string;
}

export interface GeneratedPoem {
  title: string;
  meter: string;
  verses: string[]; // Array of strings, each string is a full verse (Sadr + Ajuz)
  explanation: string;
}

export interface GenerateOptions {
  topic: string;
  meter?: string;
  mood?: string;
}
