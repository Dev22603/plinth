// Shapes shared by the server (which highlights files) and the browser (which draws them).

/** [class, text]. Class is one letter from the syntax palette, or "" for plain text. */
export type Token = [string, string];

export type Line = {
  n: number; // the line's real number in the file
  t: Token[];
  note?: string; // a "why:" comment that sat directly above this line
};

export type SourceFile = {
  path: string;
  total: number; // lines in the file on disk
  notes: number;
  lines: Line[]; // every line except the note comments themselves
};

export type SourceBundle = { files: Record<string, SourceFile> };
