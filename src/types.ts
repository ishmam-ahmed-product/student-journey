export interface Subject {
  code: string;
  name: string;
  grade: string;
  score: number;
  credits: number;
}

export interface StudentResult {
  id: string;
  studentId: string;
  semester: string;
  gpa: number;
  subjects: Subject[];
  updatedAt: string;
}

export interface Student {
  studentId: string;
  name: string;
  email: string;
  batch: string;
  department: string;
}
