
export interface SlideData {
  id: string;
  title: string;
  content: string[];
  example?: string;
  image?: string;
}

export interface LessonData {
  id: number;
  title: string;
  slides: SlideData[];
}

export const LESSONS: LessonData[] = [
  {
    id: 1,
    title: "មេរៀនទី០១៖ ការណែនាំអំពី Microsoft Excel 2019",
    slides: [
      {
        id: "l1s1",
        title: "តើអ្វីទៅជាកម្មវិធី Excel?",
        content: [
          "Excel គឺជាកម្មវិធីការិយាល័យ (Spreadsheet) ប្រើសម្រាប់គ្រប់គ្រងបញ្ជីស្នាម។",
          "ប្រើក្នុងផ្នែកគណនេយ្យ ការគណនា បូកសរុបបញ្ជីបុគ្គលិក សិស្ស និស្សិត ។ល។",
          "ជួយឱ្យការងារលឿន ងាយស្រួល និងច្បាស់លាស់។"
        ]
      },
      {
        id: "l1s2",
        title: "ការគ្រប់គ្រងឯកសារ (Workbook)",
        content: [
          "បង្កើតឯកសារថ្មី: File -> New -> Blank Document (Ctrl + N)",
          "រក្សាទុកឯកសារ: File -> Save (Ctrl + S)",
          "បិទឯកសារ: File -> Close (Ctrl + W)",
          "បើកឯកសារចាស់: File -> Open (Ctrl + O)"
        ],
        example: "ចំណាំ៖ ឯកសារ Excel 2019 មានកន្ទុយ (Extension) ជា .xlsx"
      },
      {
        id: "l1s3",
        title: "ស្វែងយល់ពី Interface (ផ្ទៃកម្មវិធី)",
        content: [
          "Quick Access Toolbar: ឧបករណ៍ប្រើប្រាស់ញឹកញាប់ (Save, Undo, Redo)",
          "Ribbon: បណ្តុំនៃ Tab ជាច្រើនដូចជា Home, Insert, Page Layout...",
          "Name Box: បង្ហាញឈ្មោះ ឬទីតាំងរបស់ Cell",
          "Formula Bar: កន្លែងវាយអត្ថបទ ឬរូបមន្ត"
        ]
      },
      {
        id: "l1s4",
        title: "Sheet, Row, Column និង Cell",
        content: [
          "Row (ជួរដេក): សម្គាល់ដោយលេខ (1, 2, 3...)",
          "Column (ជួរឈរ): សម្គាល់ដោយអក្សរ (A, B, C...)",
          "Cell: ចំណុចប្រសព្វរវាង Row និង Column (ឧទាហរណ៍៖ A1, B2)",
          "Worksheet: សន្លឹកកិច្ចការ (មាន 1,048,576 ជួរដេក និង 16,384 ជួរឈរ)"
        ]
      },
      {
        id: "l1s5",
        title: "ការបញ្ចូល និងការកែសម្រួលទិន្នន័យ",
        content: [
          "ចុចលើ Cell ដែលចង់បញ្ចូល រួចវាយអត្ថបទ ឬលេខ",
          "ចុច F2 ដើម្បីកែសម្រួលទិន្នន័យក្នុង Cell",
          "ប្រើទម្រង់ស្វ័យប្រវត្តិ (AutoFill) ដើម្បីបំពេញទិន្នន័យលឿន"
        ],
        example: "ប្រើ Mouse ទាញជ្រុងខាងក្រោមនៃ Cell ដើម្បីប្រើ AutoFill"
      }
    ]
  },
  {
    id: 2,
    title: "មេរៀនទី០២៖ ការគណនា និងការប្រើប្រាស់រូបមន្តមូលដ្ឋាន",
    slides: [
      {
        id: "l2s1",
        title: "និមិត្តសញ្ញាប្រមាណវិធិមូលដ្ឋាន",
        content: [
          "បូក (+), ដក (-), គុណ (*), ចែក (/)",
          "ស្មើ (=): ត្រូវវាយសញ្ញានេះមុនពេលចាប់ផ្តើមគណនា",
          "ស្វ័យគុណ (^), ភ្ជាប់អត្ថបទ (&)"
        ],
        example: "=30+5 លទ្ធផល 35 | =6*6 លទ្ធផល 36"
      },
      {
        id: "l2s2",
        title: "រូបមន្ត SUM និង AVERAGE",
        content: [
          "SUM: ប្រើសម្រាប់គណនាផលបូកសរុបនៃចន្លោះ Cell",
          "AVERAGE: ប្រើសម្រាប់គណនាម្ធម្យភាគ (តម្លៃមធ្យម)"
        ],
        example: "=SUM(A1:A5) | =AVERAGE(B1:B10)"
      },
      {
        id: "l2s3",
        title: "រូបមន្ត MAX និង MIN",
        content: [
          "MAX: ស្វែងរកតម្លៃធំបំផុតក្នុងបណ្តុំទិន្នន័យ",
          "MIN: ស្វែងរកតម្លៃតូចបំផុតក្នុងបណ្តុំទិន្នន័យ"
        ],
        example: "=MAX(A1:A100) រកអ្នកពិន្ទុខ្ពស់បំផុត"
      },
      {
        id: "l2s4",
        title: "រូបមន្តរាប់ (COUNT Functions)",
        content: [
          "COUNT: រាប់តែ Cell ណាដែលមានលេខ",
          "COUNTA: រាប់គ្រប់ Cell ដែលមានទិន្នន័យ (អក្សរ និងលេខ)",
          "COUNTBLANK: រាប់ Cell ដែលទទេ"
        ],
        example: "=COUNTA(A1:A10) រកចំនួនមនុស្សទាំងអស់"
      },
      {
        id: "l2s5",
        title: "ការប្រើប្រាស់ Cell Reference",
        content: [
          "Relative Reference: (A1) ផ្លាស់ប្តូរតាមទីតាំងពេល Copy",
          "Absolute Reference: ($A$1) មិនផ្លាស់ប្តូរទីតាំងឡើយ",
          "Mixed Reference: ($A1 ឬ A$1) ជាប់តែជួរឈរ ឬជួរដេក"
        ],
        example: "ប្រើ F4 ដើម្បីប្តូរទៅជា Absolute Reference ($)"
      }
    ]
  },
  {
    id: 3,
    title: "មេរៀនទី០៣៖ ការប្រើប្រាស់រូបមន្តលក្ខខណ្ឌ",
    slides: [
      {
        id: "l3s1",
        title: "រូបមន្ត IF មូលដ្ឋាន",
        content: [
          "ប្រើសម្រាប់ផ្ទៀងផ្ទាត់លក្ខខណ្ឌមួយ (True/False)",
          "ទំរង់៖ =IF(លក្ខខណ្ឌ, តម្លៃបើពិត, តម្លៃបើមិនពិត)"
        ],
        example: "=IF(A1>=50, \"ជាប់\", \"ធ្លាក់\")"
      },
      {
        id: "l3s2",
        title: "រូបមន្ត Nested IF (IF ត្រួតគ្នា)",
        content: [
          "ប្រើសម្រាប់លក្ខខណ្ឌច្រើនជាងពីរ",
          "ឧទាហរណ៍៖ កំណត់និទ្ទេស A, B, C, D, E, F"
        ],
        example: "=IF(A1>=90, \"A\", IF(A1>=80, \"B\", \"C\"))"
      },
      {
        id: "l3s3",
        title: "រូបមន្ត COUNTIF",
        content: [
          "ប្រើសម្រាប់រាប់ចំនួនតាមលក្ខខណ្ឌដែលកំណត់",
          "ឧទាហរណ៍៖ រាប់ចំនួនសិស្សស្រី ឬសិស្សដែលជាប់"
        ],
        example: "=COUNTIF(B1:B10, \"ស្រី\")"
      },
      {
        id: "l3s4",
        title: "រូបមន្ត SUMIF",
        content: [
          "ប្រើសម្រាប់បូកសរុបតាមលក្ខខណ្ឌ",
          "ឧទាហរណ៍៖ បូកសរុបប្រាក់បៀវត្សសម្រាប់តែផ្នែកលក់"
        ],
        example: "=SUMIF(Department, \"Sales\", Salary)"
      },
      {
        id: "l3s5",
        title: "រូបមន្ត IFERROR",
        content: [
          "ប្រើសម្រាប់គ្រប់គ្រងកំហុស (Error) ក្នុងរូបមន្ត",
          "ជៀសវាងការបង្ហាញសញ្ញា #DIV/0! ឬ #N/A"
        ],
        example: "=IFERROR(A1/B1, 0)"
      }
    ]
  },
  {
    id: 4,
    title: "មេរៀនទី០៤៖ រូបមន្តអត្ថបទ (Text Functions)",
    slides: [
      {
        id: "l4s1",
        title: "រូបមន្ត UPPER, LOWER និង PROPER",
        content: [
          "UPPER: ប្តូរអក្សរទៅជាអក្សរធំទាំងអស់",
          "LOWER: ប្តូរអក្សរទៅជាអក្សរតូចទាំងអស់",
          "PROPER: ប្តូរអក្សរដើមពាក្យទៅជាអក្សរធំ"
        ],
        example: "=PROPER(\"cambodia\") -> Cambodia"
      },
      {
        id: "l4s2",
        title: "រូបមន្ត LEFT, RIGHT និង MID",
        content: [
          "LEFT: កាត់យកអក្សរពីខាងឆ្វេង",
          "RIGHT: កាត់យកអក្សរពីខាងស្តាំ",
          "MID: កាត់យកអក្សរពីចន្លោះកណ្តាល"
        ],
        example: "=LEFT(\"Excel\", 2) -> Ex"
      },
      {
        id: "l4s3",
        title: "រូបមន្ត CONCATENATE ឬ &",
        content: [
          "ប្រើសម្រាប់ភ្ជាប់អត្ថបទពី Cell ផ្សេងគ្នាបញ្ចូលគ្នា",
          "ក្នុង Excel ថ្មីគេប្រើរូបមន្ត CONCAT ឬ TEXTJOIN"
        ],
        example: "=A1 & \" \" & B1"
      },
      {
        id: "l4s4",
        title: "រូបមន្ត len និង TRIM",
        content: [
          "LEN: រាប់ចំនួនតួអក្សរទាំងអស់ (រួមទាំងដកឃ្លា)",
          "TRIM: លុបចោលចន្លោះដកឃ្លាដែលលើស"
        ],
        example: "=LEN(\"Hello\") -> 5"
      },
      {
        id: "l4s5",
        title: "រូបមន្ត FIND និង SEARCH",
        content: [
          "FIND: ស្វែងរកទីតាំងអក្សរ (ប្រកាន់អក្សរតូចធំ)",
          "SEARCH: ស្វែងរកទីតាំងអក្សរ (មិនប្រកាន់អក្សរតូចធំ)"
        ]
      }
    ]
  },
  {
    id: 5,
    title: "មេរៀនទី០៥៖ រូបមន្តកាលបរិច្ឆេទ និងពេលវេលា",
    slides: [
      {
        id: "l5s1",
        title: "រូបមន្ត TODAY និង NOW",
        content: [
          "TODAY(): បង្ហាញថ្ងៃខែឆ្នាំបច្ចុប្បន្ន",
          "NOW(): បង្ហាញថ្ងៃខែឆ្នាំ និងម៉ោងបច្ចុប្បន្ន"
        ],
        example: "រូបមន្តនេះនឹង Update ដោយស្វ័យប្រវត្តិរាល់ពេលបើកឯកសារ"
      },
      {
        id: "l5s2",
        title: "រូបមន្ត DAY, MONTH, YEAR",
        content: [
          "DAY: ទាញយកថ្ងៃពីកាលបរិច្ឆេទ",
          "MONTH: ទាញយកខែពីកាលបរិច្ឆេទ",
          "YEAR: ទាញយកឆ្នាំពីកាលបរិច្ឆេទ"
        ],
        example: "=YEAR(\"14/05/2026\") -> 2026"
      },
      {
        id: "l5s3",
        title: "រូបមន្ត DATE និង DATEDIF",
        content: [
          "DATE: បង្កើតកាលបរិច្ឆេទពីលេខឆ្នាំ ខែ ថ្ងៃ",
          "DATEDIF: គណនាគម្លាតរវាងកាលបរិច្ឆេទពីរ (រកអាយុ)"
        ],
        example: "=DATEDIF(BirthDate, TODAY(), \"Y\") រកអាយុ"
      },
      {
        id: "l5s4",
        title: "រូបមន្ត NETWORKDAYS",
        content: [
          "ប្រើសម្រាប់រាប់ចំនួនថ្ងៃធ្វើការ (ដកថ្ងៃសៅរ៍-អាទិត្យ)",
          "អាចដកថ្ងៃឈប់សម្រាកបុណ្យជាតិបាន"
        ]
      },
      {
        id: "l5s5",
        title: "រូបមន្ត HOUR, MINUTE, SECOND",
        content: [
          "ប្រើសម្រាប់បំបែកម៉ោង នាទី និងវិនាទី ចេញពីពេលវេលា"
        ]
      }
    ]
  },
  {
    id: 6,
    title: "មេរៀនទី០៦៖ ការស្វែងរកទិន្នន័យ (Lookup Functions)",
    slides: [
      {
        id: "l6s1",
        title: "រូបមន្ត VLOOKUP",
        content: [
          "ប្រើសម្រាប់ស្វែងរកទិន្នន័យតាមជួរឈរ (Vertical)",
          "ពេញនិយមបំផុតសម្រាប់ការទាញទិន្នន័យពីតារាងផ្សេង"
        ],
        example: "=VLOOKUP(ID, Table, ColumnIndex, 0)"
      },
      {
        id: "l6s2",
        title: "រូបមន្ត HLOOKUP",
        content: [
          "ប្រើសម្រាប់ស្វែងរកទិន្នន័យតាមជួរដេក (Horizontal)"
        ]
      },
      {
        id: "l6s3",
        title: "រូបមន្ត INDEX និង MATCH",
        content: [
          "ប្រើរួមគ្នាដើម្បីជំនួស VLOOKUP ដែលមានសមត្ថភាពខ្ពស់ជាង",
          "អាចស្វែងរកទិន្នន័យពីស្តាំទៅឆ្វេងបាន"
        ]
      },
      {
        id: "l6s4",
        title: "រូបមន្ត LOOKUP",
        content: [
          "ស្វែងរកតម្លៃក្នុងជួរដេក ឬជួរឈរតែមួយ"
        ]
      },
      {
        id: "l6s5",
        title: "រូបមន្ត XLOOKUP (Excel 2019/365)",
        content: [
          "ជាបច្ចេកវិទ្យាថ្មីបំផុត ងាយស្រួលជាង VLOOKUP",
          "មិនចាំបាច់បារម្ភរឿងលេខលំដាប់ជួរឈរ"
        ]
      }
    ]
  },
  {
    id: 7,
    title: "មេរៀនទី០៧៖ ឧបករណ៍គ្រប់គ្រងទិន្នន័យ",
    slides: [
      {
        id: "l7s1",
        title: "Data Sorting (ការតម្រៀប)",
        content: [
          "តម្រៀបពីតូចទៅធំ (A-Z) ឬធំទៅតូច (Z-A)",
          "តម្រៀបតាមពណ៌ ឬតម្រៀបតាមលក្ខខណ្ឌច្រើនជាន់ (Custom Sort)"
        ]
      },
      {
        id: "l7s2",
        title: "Data Filtering (ការចម្រោះ)",
        content: [
          "ជ្រើសរើសបង្ហាញតែទិន្នន័យដែលត្រូវការ",
          "ប្រើ Text Filter ឬ Number Filter សម្រាប់លក្ខខណ្ឌជាក់លាក់"
        ]
      },
      {
        id: "l7s3",
        title: "Data Validation",
        content: [
          "កំណត់ការបញ្ចូលទិន្នន័យឱ្យបានត្រឹមត្រូវ",
          "Dropdown List: បង្កើតបញ្ជីជ្រើសរើសដើម្បីកុំឱ្យវាយខុស"
        ],
        example: "Settings -> Validation Criteria -> Allow: List"
      },
      {
        id: "l7s4",
        title: "Remove Duplicates",
        content: [
          "លុបទិន្នន័យដែលស្ទួនគ្នាដោយស្វ័យប្រវត្តិ"
        ]
      },
      {
        id: "l7s5",
        title: "Flash Fill (Ctrl + E)",
        content: [
          "បំពេញទិន្នន័យដោយឆ្លាតវៃតាមគំរូដែលយើងវាយលើកដំបូង"
        ]
      }
    ]
  },
  {
    id: 8,
    title: "មេរៀនទី០៨៖ ការរៀបចំទម្រង់តារាង (Formatting)",
    slides: [
      {
        id: "l8s1",
        title: "Conditional Formatting",
        content: [
          "ប្តូរពណ៌ Cell ដោយស្វ័យប្រវត្តិទៅតាមលក្ខខណ្ឌ",
          "ឧទាហរណ៍៖ បើពិន្ទុ < ៥០ ឱ្យចេញពណ៌ក្រហម"
        ]
      },
      {
        id: "l8s2",
        title: "Format as Table",
        content: [
          "ប្តូរតារាងធម្មតាឱ្យទៅជា Table ដែលមាន Style ស្អាត",
          "ងាយស្រួលក្នុងការគ្រប់គ្រង និងបន្ថែមទិន្នន័យ"
        ]
      },
      {
        id: "l8s3",
        title: "Cell Styles & Merge Cells",
        content: [
          "ការដាក់ពណ៌ បន្ទាត់ និងការបញ្ចូល Cell ច្រើនជាតែមួយ"
        ]
      },
      {
        id: "l8s4",
        title: "Number Formatting",
        content: [
          "Currency ($), Accounting, Percentage (%)",
          "Custom Format: បង្កើតទម្រង់លេខដោយខ្លួនឯង"
        ]
      },
      {
        id: "l8s5",
        title: "Freeze Panes",
        content: [
          "បង្កកជួរដេក ឬជួរឈរខាងលើ ដើម្បីងាយស្រួលមើលពេលទាញចុះក្រោម"
        ],
        example: "View -> Freeze Panes -> Freeze Top Row"
      }
    ]
  },
  {
    id: 9,
    title: "មេរៀនទី០៩៖ ក្រាហ្វិក និងតារាងសង្ខេប (Charts & Pivot)",
    slides: [
      {
        id: "l9s1",
        title: "ការបង្កើតក្រាហ្វិក (Charts)",
        content: [
          "Column Chart: សម្រាប់ប្រៀបធៀបទិន្នន័យ",
          "Pie Chart: សម្រាប់បង្ហាញជាភាគរយនៃសរុប",
          "Line Chart: សម្រាប់បង្ហាញនិន្នាការតាមពេលវេលា"
        ]
      },
      {
        id: "l9s2",
        title: "ការកែសម្រួលក្រាហ្វិក",
        content: [
          "ប្តូរពណ៌ បន្ថែមចំណងជើង (Chart Title)",
          "បន្ថែម Data Labels ដើម្បីបង្ហាញលេខលើក្រាហ្វ"
        ]
      },
      {
        id: "l9s3",
        title: "Pivot Table មូលដ្ឋាន",
        content: [
          "ឧបករណ៍ដ៏មានអំណាចសម្រាប់សង្ខេបទិន្នន័យរាប់ម៉ឺនជួរ",
          "អាចវិភាគទិន្នន័យតាមច្រើនទិដ្ឋភាពក្នុងពេលតែមួយ"
        ]
      },
      {
        id: "l9s4",
        title: "Pivot Chart",
        content: [
          "បង្កើតក្រាហ្វដែល Update តាម Pivot Table"
        ]
      },
      {
        id: "l9s5",
        title: "Slicer & Timeline",
        content: [
          "ប៊ូតុងសម្រាប់ចុច Filter លើ Pivot Table ឱ្យកាន់តែរហ័ស"
        ]
      }
    ]
  },
  {
    id: 10,
    title: "មេរៀនទី១០៖ ការការពារ និងការបោះពុម្ព (Security & Print)",
    slides: [
      {
        id: "l10s1",
        title: "ការដាក់លេខសម្ងាត់ (Password)",
        content: [
          "Protect Sheet: ការពារមិនឱ្យគេកែទិន្នន័យក្នុងសន្លឹកកិច្ចការ",
          "Protect Workbook: ការពារមិនឱ្យគេបន្ថែម ឬលុប Sheet",
          "Encrypt with Password: ដាក់លេខសម្ងាត់ពេលបើកឯកសារ"
        ]
      },
      {
        id: "l10s2",
        title: "ការរៀបចំទំព័របោះពុម្ព (Page Setup)",
        content: [
          "Margins: កំណត់គម្លាតសងខាង",
          "Orientation: ប្តូរក្រដាសដេក ឬឈរ",
          "Size: ជ្រើសរើសទំហំក្រដាស (A4, Letter...)"
        ]
      },
      {
        id: "l10s3",
        title: "Print Area & Page Breaks",
        content: [
          "Print Area: កំណត់បោះពុម្ពតែផ្នែកដែលចង់បាន",
          "Page Break Preview: ពិនិត្យមើលកន្លែងដែលក្រដាសត្រូវដាច់"
        ]
      },
      {
        id: "l10s4",
        title: "Header & Footer",
        content: [
          "ដាក់លេខទំព័រ ឬឈ្មោះឯកសារនៅផ្នែកខាងលើ ឬខាងក្រោមក្រដាស"
        ]
      },
      {
        id: "l10s5",
        title: "ការនាំចេញជា PDF (Export to PDF)",
        content: [
          "រក្សាទុកឯកសារជាទម្រង់ PDF ដើម្បីងាយស្រួលផ្ញើ ឬបោះពុម្ព"
        ],
        example: "File -> Export -> Create PDF/XPS Document"
      }
    ]
  }
];
