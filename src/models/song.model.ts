export interface Song {
  id: number;
  title: string;
  mood: string;
  instrument: string;
  filePath: string;
  image?: string;
  artist?: string;
  description?: string;   
  duration?: string;
}