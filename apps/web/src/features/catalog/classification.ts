export interface ClassificationSuggestion {
  code: string;
  label: string;
}

const SUBJECT_RULES: Array<{ code: string; label: string; terms: string[] }> = [
  { code: '385', label: 'Đường sắt', terms: ['duong sat', 'railway', 'railroad', 'rail transport'] },
  { code: '625.7', label: 'Đường bộ và giao thông đường bộ', terms: ['duong bo', 'duong cao toc', 'cau duong', 'road engineering', 'highway'] },
  { code: '388', label: 'Giao thông và vận tải', terms: ['giao thong', 'van tai', 'logistics', 'transport', 'shipping'] },
  { code: '004', label: 'Tin học và máy tính', terms: ['tin hoc', 'may tinh', 'lap trinh', 'phan mem', 'computer', 'software', 'du lieu'] },
  { code: '020', label: 'Thư viện và thông tin học', terms: ['thu vien', 'thu muc hoc', 'library science'] },
  { code: '340', label: 'Pháp luật', terms: ['phap luat', 'luat hoc', 'law'] },
  { code: '330', label: 'Kinh tế', terms: ['kinh te', 'tai chinh', 'ngan hang', 'economics'] },
  { code: '658', label: 'Quản trị và quản lý', terms: ['quan tri', 'quan ly', 'kinh doanh', 'business management'] },
  { code: '370', label: 'Giáo dục', terms: ['giao duc', 'su pham', 'education', 'teaching'] },
  { code: '510', label: 'Toán học', terms: ['toan hoc', 'dai so', 'hinh hoc', 'mathematics'] },
  { code: '530', label: 'Vật lý', terms: ['vat ly', 'co hoc', 'dien hoc', 'physics'] },
  { code: '540', label: 'Hóa học', terms: ['hoa hoc', 'chemistry'] },
  { code: '570', label: 'Sinh học', terms: ['sinh hoc', 'biology'] },
  { code: '610', label: 'Y học và sức khỏe', terms: ['y hoc', 'suc khoe', 'medicine', 'health'] },
  { code: '620', label: 'Kỹ thuật và công nghệ', terms: ['ky thuat', 'co khi', 'xay dung', 'engineering'] },
  { code: '400', label: 'Ngôn ngữ', terms: ['ngon ngu', 'linguistics', 'language'] },
  { code: '800', label: 'Văn học', terms: ['van hoc', 'tho ca', 'literature'] },
  { code: '900', label: 'Lịch sử', terms: ['lich su', 'history'] },
  { code: '910', label: 'Địa lý và du lịch', terms: ['dia ly', 'du lich', 'geography', 'tourism'] },
];

function normalizeSubject(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLocaleLowerCase('vi-VN')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function suggestClassification(subject: string): ClassificationSuggestion | null {
  const normalizedSubject = normalizeSubject(subject);
  if (!normalizedSubject) return null;

  for (const rule of SUBJECT_RULES) {
    if (rule.terms.some((term) => ` ${normalizedSubject} `.includes(` ${normalizeSubject(term)} `))) {
      return { code: rule.code, label: rule.label };
    }
  }
  return null;
}

function filingMark(value: string): string {
  const firstName = value.split(/[;,]/, 1)[0]?.trim().split(/\s+/)[0] ?? '';
  const normalized = normalizeSubject(firstName).replace(/\s/g, '').toUpperCase();
  return normalized.slice(0, 3) || 'ANON';
}

export function suggestCallNumber(input: {
  classification: string;
  author: string;
  title: string;
  publishYear: string;
}): string {
  const classification = input.classification.trim();
  if (!classification) return '';

  const mark = filingMark(input.author || input.title);
  return [classification, mark, input.publishYear.trim()].filter(Boolean).join(' ');
}
