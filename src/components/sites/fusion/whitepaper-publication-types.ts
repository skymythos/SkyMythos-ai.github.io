type TextPair = [title: string, text: string];
type TableRow = [string, string, string];

export type IllustratedSheet = {
  points: TextPair[];
  takeaway: TextPair;
} & (
  | { figure: { file: string; alt: string; caption: string }; table?: never }
  | { table: { headers: TableRow; rows: TableRow[] }; figure?: never }
);

type ReadingSheet = {
  body: { heading: string; paragraphs: string[] }[];
};

type PaperSheet = {
  title: string;
  lead: string;
} & (IllustratedSheet | ReadingSheet);

export type PaperPage = PaperSheet & {
  section: string;
  continuations?: PaperSheet[];
};
