type Record_ = {
  id: number;
  name: string;
  email: string;
  age: number;
  active: boolean;
  score: number;
  city: string;
  country: string;
  role: string;
  notes: string;
};

const run = (f: () => Record_[][]): Record_[][] => f();

export const result: Record_[][] = run(() => ([{
  id: 1,
  name: "a",
  email: "a@example.com",
  age: 30,
  active: true,
  score: 1.5,
  city: "x",
  country: "y",
  role: "admin",
  notes: "",
}]));
