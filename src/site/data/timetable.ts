// The 2026 bell times and the Form 1 to 4 timetable, from the school's printed
// timetable (database/timetable_periods_2026.sql and timetable_slots_2026.sql).
// Lower and Upper 6 run option blocks and are not listed here.

export interface Period { index: number; label: string; start: string; end: string; teaching: boolean }

export const PERIODS: Period[] = [
  {
    "index": 1,
    "label": "Period 1",
    "start": "07:30",
    "end": "08:05",
    "teaching": true
  },
  {
    "index": 2,
    "label": "Period 2",
    "start": "08:05",
    "end": "08:40",
    "teaching": true
  },
  {
    "index": 3,
    "label": "Period 3",
    "start": "08:40",
    "end": "09:15",
    "teaching": true
  },
  {
    "index": 4,
    "label": "Period 4",
    "start": "09:15",
    "end": "09:50",
    "teaching": true
  },
  {
    "index": 5,
    "label": "Period 5",
    "start": "09:50",
    "end": "10:25",
    "teaching": true
  },
  {
    "index": 6,
    "label": "Break",
    "start": "10:25",
    "end": "10:40",
    "teaching": false
  },
  {
    "index": 7,
    "label": "Period 6",
    "start": "10:40",
    "end": "11:15",
    "teaching": true
  },
  {
    "index": 8,
    "label": "Period 7",
    "start": "11:15",
    "end": "11:50",
    "teaching": true
  },
  {
    "index": 9,
    "label": "Period 8",
    "start": "11:50",
    "end": "12:25",
    "teaching": true
  },
  {
    "index": 10,
    "label": "Period 9",
    "start": "12:25",
    "end": "13:00",
    "teaching": true
  },
  {
    "index": 11,
    "label": "Lunch",
    "start": "13:00",
    "end": "13:45",
    "teaching": false
  },
  {
    "index": 12,
    "label": "Period 10",
    "start": "13:45",
    "end": "14:20",
    "teaching": true
  },
  {
    "index": 13,
    "label": "Period 11",
    "start": "14:20",
    "end": "14:55",
    "teaching": true
  },
  {
    "index": 14,
    "label": "Period 12",
    "start": "14:55",
    "end": "15:30",
    "teaching": true
  }
];

/** form → day (1 Monday to 5 Friday) → period index → subject. A missing period is a free or study period. */
export const WEEK: Record<string, Record<number, Record<number, string>>> = {
  "Form 1": {
    "1": {
      "1": "Mathematics",
      "2": "English",
      "3": "Computer Science",
      "4": "Computer Science",
      "5": "Combined Science",
      "7": "Heritage Studies",
      "8": "Economics",
      "9": "Accounts",
      "10": "Shona",
      "12": "Geography"
    },
    "2": {
      "1": "Economics",
      "2": "Mathematics",
      "4": "Heritage Studies",
      "5": "Geography",
      "7": "Shona",
      "8": "Accounts",
      "9": "English",
      "10": "Combined Science",
      "12": "Clubs",
      "13": "Clubs",
      "14": "Clubs"
    },
    "3": {
      "1": "Shona",
      "2": "English",
      "3": "Mathematics",
      "4": "Heritage Studies",
      "8": "Accounts",
      "9": "Economics",
      "10": "Combined Science"
    },
    "4": {
      "1": "Mathematics",
      "2": "Shona",
      "3": "Geography",
      "4": "Combined Science",
      "5": "Combined Science",
      "7": "Heritage Studies",
      "8": "Economics",
      "9": "English",
      "10": "Computer Science",
      "12": "Clubs",
      "13": "Clubs",
      "14": "Clubs"
    },
    "5": {
      "1": "Shona",
      "2": "Mathematics",
      "3": "English",
      "4": "Geography",
      "5": "Economics",
      "7": "Accounts",
      "8": "Computer Science",
      "9": "Computer Science",
      "10": "Computer Science"
    }
  },
  "Form 2": {
    "1": {
      "1": "English",
      "2": "Shona",
      "3": "Accounts",
      "4": "Economics",
      "5": "Mathematics",
      "7": "History",
      "8": "Computer Science",
      "9": "Computer Science",
      "10": "Computer Science",
      "12": "Heritage Studies"
    },
    "2": {
      "1": "English",
      "2": "Economics",
      "3": "Geography",
      "4": "Mathematics",
      "5": "Accounts",
      "7": "History",
      "9": "Combined Science",
      "10": "Shona",
      "12": "Clubs",
      "13": "Clubs",
      "14": "Clubs"
    },
    "3": {
      "1": "Mathematics",
      "2": "Economics",
      "3": "Geography",
      "4": "English",
      "5": "Combined Science",
      "7": "History",
      "8": "Shona",
      "9": "Heritage Studies"
    },
    "4": {
      "1": "Shona",
      "2": "Mathematics",
      "3": "Economics",
      "4": "Geography",
      "5": "History",
      "7": "Heritage Studies",
      "8": "English",
      "9": "Computer Science",
      "10": "Computer Science",
      "12": "Clubs",
      "13": "Clubs",
      "14": "Clubs"
    },
    "5": {
      "1": "Accounts",
      "2": "Shona",
      "3": "Mathematics",
      "4": "Economics",
      "5": "English",
      "7": "Geography",
      "8": "Combined Science",
      "9": "Combined Science",
      "10": "Heritage Studies"
    }
  },
  "Form 3": {
    "1": {
      "1": "Shona",
      "2": "Geography",
      "3": "Mathematics",
      "4": "English",
      "5": "Accounts",
      "7": "Physics",
      "8": "Combined Science",
      "9": "Heritage Studies",
      "10": "Biology",
      "12": "Family & Religious Studies",
      "13": "Computer Science",
      "14": "Computer Science"
    },
    "2": {
      "1": "Chemistry",
      "2": "English",
      "3": "Mathematics",
      "4": "Biology",
      "5": "Biology",
      "7": "Geography",
      "8": "Family & Religious Studies",
      "9": "Business Enterprise Skills",
      "10": "Physics",
      "12": "Clubs",
      "13": "Clubs",
      "14": "Clubs"
    },
    "3": {
      "1": "English",
      "2": "Chemistry",
      "3": "Combined Science",
      "4": "Combined Science",
      "5": "Mathematics",
      "7": "Physics",
      "8": "History",
      "9": "Shona",
      "10": "Heritage Studies",
      "12": "Computer Science",
      "13": "Computer Science",
      "14": "Computer Science"
    },
    "4": {
      "1": "Business Enterprise Skills",
      "2": "Chemistry",
      "3": "Family & Religious Studies",
      "4": "History",
      "5": "Shona",
      "7": "Mathematics",
      "8": "Accounts",
      "9": "Combined Science",
      "10": "Physics",
      "12": "Clubs",
      "13": "Clubs",
      "14": "Clubs"
    },
    "5": {
      "1": "Mathematics",
      "2": "English",
      "3": "Biology",
      "4": "Heritage Studies",
      "5": "Shona",
      "7": "History",
      "8": "Accounts",
      "9": "Business Enterprise Skills",
      "10": "Geography"
    }
  },
  "Form 4": {
    "1": {
      "1": "Geography",
      "2": "Mathematics",
      "3": "English",
      "4": "Heritage Studies",
      "5": "Shona",
      "7": "Accounts",
      "8": "Family & Religious Studies",
      "9": "Combined Science",
      "10": "Business Enterprise Skills",
      "14": "History"
    },
    "2": {
      "1": "Mathematics",
      "3": "History",
      "4": "Heritage Studies",
      "7": "Combined Science",
      "8": "Geography",
      "9": "Shona",
      "10": "English",
      "12": "Clubs",
      "13": "Clubs",
      "14": "Clubs"
    },
    "3": {
      "1": "Business Enterprise Skills",
      "2": "Mathematics",
      "4": "Accounts",
      "5": "Geography",
      "7": "Shona",
      "8": "Computer Science",
      "9": "Combined Science",
      "10": "Combined Science",
      "12": "Family & Religious Studies",
      "13": "English",
      "14": "English"
    },
    "4": {
      "1": "Accounts",
      "2": "Geography",
      "3": "Mathematics",
      "4": "Accounts",
      "5": "Business Enterprise Skills",
      "7": "Combined Science",
      "8": "Family & Religious Studies",
      "9": "Heritage Studies",
      "10": "English",
      "12": "Clubs",
      "13": "Clubs",
      "14": "Clubs"
    },
    "5": {
      "1": "History",
      "2": "Accounts",
      "3": "Mathematics",
      "4": "English",
      "5": "Combined Science",
      "7": "Business Enterprise Skills",
      "8": "Heritage Studies",
      "9": "Shona",
      "10": "Shona"
    }
  }
};
