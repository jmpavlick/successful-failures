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

const save = (record: Record_): Record_ => record;

export const result: Record_ = save({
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
  nickname: "b",
});
