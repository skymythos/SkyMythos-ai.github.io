type TextPair = [title: string, text: string];
type TableRow = [string, string, string];

export type PaperPage = {
  section: string;
  title: string;
  lead: string;
  points: TextPair[];
  takeaway: TextPair;
} & (
  | { figure: { file: string; alt: string; caption: string }; table?: never }
  | { table: { headers: TableRow; rows: TableRow[] }; figure?: never }
);
