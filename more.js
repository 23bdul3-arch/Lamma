function thirteenQuestion(q, answers, traps) {
  return {
    q,
    answers: answers.map((text, index) => ({ text, points: (index + 1) * 100, aliases: [] })),
    traps: [
      { text: traps[0], points: -100, aliases: [] },
      { text: traps[1], points: -300, aliases: [] },
      { text: traps[2], points: -700, aliases: [] }
    ]
  };
}

window.LAMMA_THIRTEEN_CATS = [
  {
    "id": "flags",
    "name": "أعلام",
    "questions": [
      {
        "q": "سمّوا دولة علمها فيه أخضر",
        "answers": [
          {
            "text": "السعودية",
            "points": 100,
            "aliases": []
          },
          {
            "text": "البرازيل",
            "points": 200,
            "aliases": []
          },
          {
            "text": "إيطاليا",
            "points": 300,
            "aliases": []
          },
          {
            "text": "المكسيك",
            "points": 400,
            "aliases": []
          },
          {
            "text": "الجزائر",
            "points": 500,
            "aliases": []
          },
          {
            "text": "باكستان",
            "points": 600,
            "aliases": []
          },
          {
            "text": "نيجيريا",
            "points": 700,
            "aliases": []
          },
          {
            "text": "ليبيا",
            "points": 800,
            "aliases": []
          },
          {
            "text": "موريتانيا",
            "points": 900,
            "aliases": []
          },
          {
            "text": "زامبيا",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "الكويت",
            "points": -100,
            "aliases": []
          },
          {
            "text": "الإمارات",
            "points": -300,
            "aliases": []
          },
          {
            "text": "عمان",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا دولة علمها فيه هلال",
        "answers": [
          {
            "text": "تركيا",
            "points": 100,
            "aliases": []
          },
          {
            "text": "تونس",
            "points": 200,
            "aliases": []
          },
          {
            "text": "الجزائر",
            "points": 300,
            "aliases": []
          },
          {
            "text": "باكستان",
            "points": 400,
            "aliases": []
          },
          {
            "text": "ماليزيا",
            "points": 500,
            "aliases": []
          },
          {
            "text": "ليبيا",
            "points": 600,
            "aliases": []
          },
          {
            "text": "سنغافورة",
            "points": 700,
            "aliases": []
          },
          {
            "text": "جزر القمر",
            "points": 800,
            "aliases": []
          },
          {
            "text": "أوزبكستان",
            "points": 900,
            "aliases": []
          },
          {
            "text": "المالديف",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "أذربيجان",
            "points": -100,
            "aliases": []
          },
          {
            "text": "تركمانستان",
            "points": -300,
            "aliases": []
          },
          {
            "text": "موريتانيا",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا دولة علمها فيه نجمة",
        "answers": [
          {
            "text": "أمريكا",
            "points": 100,
            "aliases": []
          },
          {
            "text": "الصين",
            "points": 200,
            "aliases": []
          },
          {
            "text": "تركيا",
            "points": 300,
            "aliases": []
          },
          {
            "text": "المغرب",
            "points": 400,
            "aliases": []
          },
          {
            "text": "تونس",
            "points": 500,
            "aliases": []
          },
          {
            "text": "الجزائر",
            "points": 600,
            "aliases": []
          },
          {
            "text": "باكستان",
            "points": 700,
            "aliases": []
          },
          {
            "text": "ماليزيا",
            "points": 800,
            "aliases": []
          },
          {
            "text": "سنغافورة",
            "points": 900,
            "aliases": []
          },
          {
            "text": "أستراليا",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "الأردن",
            "points": -100,
            "aliases": []
          },
          {
            "text": "الصومال",
            "points": -300,
            "aliases": []
          },
          {
            "text": "فيتنام",
            "points": -700,
            "aliases": []
          }
        ]
      }
    ]
  },
  {
    "id": "geo",
    "name": "جغرافيا",
    "questions": [
      {
        "q": "سمّوا بحراً أو محيطاً",
        "answers": [
          {
            "text": "الخليج العربي",
            "points": 100,
            "aliases": []
          },
          {
            "text": "البحر الأحمر",
            "points": 200,
            "aliases": []
          },
          {
            "text": "البحر المتوسط",
            "points": 300,
            "aliases": []
          },
          {
            "text": "بحر العرب",
            "points": 400,
            "aliases": []
          },
          {
            "text": "المحيط الهندي",
            "points": 500,
            "aliases": []
          },
          {
            "text": "المحيط الأطلسي",
            "points": 600,
            "aliases": []
          },
          {
            "text": "المحيط الهادئ",
            "points": 700,
            "aliases": []
          },
          {
            "text": "البحر الأسود",
            "points": 800,
            "aliases": []
          },
          {
            "text": "البحر الميت",
            "points": 900,
            "aliases": []
          },
          {
            "text": "بحر قزوين",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "المحيط المتجمد الشمالي",
            "points": -100,
            "aliases": []
          },
          {
            "text": "البحر الكاريبي",
            "points": -300,
            "aliases": []
          },
          {
            "text": "بحر اليابان",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا صحراء",
        "answers": [
          {
            "text": "الربع الخالي",
            "points": 100,
            "aliases": []
          },
          {
            "text": "الصحراء الكبرى",
            "points": 200,
            "aliases": []
          },
          {
            "text": "النفود",
            "points": 300,
            "aliases": []
          },
          {
            "text": "الدهناء",
            "points": 400,
            "aliases": []
          },
          {
            "text": "صحراء كلهاري",
            "points": 500,
            "aliases": []
          },
          {
            "text": "صحراء غوبي",
            "points": 600,
            "aliases": []
          },
          {
            "text": "صحراء أتاكاما",
            "points": 700,
            "aliases": []
          },
          {
            "text": "صحراء ناميب",
            "points": 800,
            "aliases": []
          },
          {
            "text": "صحراء سونورا",
            "points": 900,
            "aliases": []
          },
          {
            "text": "صحراء موهافي",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "صحراء النقب",
            "points": -100,
            "aliases": []
          },
          {
            "text": "صحراء ثار",
            "points": -300,
            "aliases": []
          },
          {
            "text": "صحراء كاراكوم",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا جبلاً أو سلسلة جبال",
        "answers": [
          {
            "text": "إفرست",
            "points": 100,
            "aliases": []
          },
          {
            "text": "الهيمالايا",
            "points": 200,
            "aliases": []
          },
          {
            "text": "جبل لبنان",
            "points": 300,
            "aliases": []
          },
          {
            "text": "جبل طويق",
            "points": 400,
            "aliases": []
          },
          {
            "text": "كليمنجارو",
            "points": 500,
            "aliases": []
          },
          {
            "text": "جبال الألب",
            "points": 600,
            "aliases": []
          },
          {
            "text": "جبل فوجي",
            "points": 700,
            "aliases": []
          },
          {
            "text": "جبال الأنديز",
            "points": 800,
            "aliases": []
          },
          {
            "text": "جبال روكي",
            "points": 900,
            "aliases": []
          },
          {
            "text": "جبل كي تو",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "جبال الأطلس",
            "points": -100,
            "aliases": []
          },
          {
            "text": "جبل الشيخ",
            "points": -300,
            "aliases": []
          },
          {
            "text": "جبل موسى",
            "points": -700,
            "aliases": []
          }
        ]
      }
    ]
  },
  {
    "id": "countries",
    "name": "دول",
    "questions": [
      {
        "q": "سمّوا دولة عربية",
        "answers": [
          {
            "text": "الكويت",
            "points": 100,
            "aliases": []
          },
          {
            "text": "السعودية",
            "points": 200,
            "aliases": []
          },
          {
            "text": "مصر",
            "points": 300,
            "aliases": []
          },
          {
            "text": "الإمارات",
            "points": 400,
            "aliases": []
          },
          {
            "text": "قطر",
            "points": 500,
            "aliases": []
          },
          {
            "text": "البحرين",
            "points": 600,
            "aliases": []
          },
          {
            "text": "عمان",
            "points": 700,
            "aliases": []
          },
          {
            "text": "الأردن",
            "points": 800,
            "aliases": []
          },
          {
            "text": "العراق",
            "points": 900,
            "aliases": []
          },
          {
            "text": "موريتانيا",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "سوريا",
            "points": -100,
            "aliases": []
          },
          {
            "text": "لبنان",
            "points": -300,
            "aliases": []
          },
          {
            "text": "اليمن",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا دولة في أفريقيا",
        "answers": [
          {
            "text": "مصر",
            "points": 100,
            "aliases": []
          },
          {
            "text": "المغرب",
            "points": 200,
            "aliases": []
          },
          {
            "text": "تونس",
            "points": 300,
            "aliases": []
          },
          {
            "text": "الجزائر",
            "points": 400,
            "aliases": []
          },
          {
            "text": "السودان",
            "points": 500,
            "aliases": []
          },
          {
            "text": "ليبيا",
            "points": 600,
            "aliases": []
          },
          {
            "text": "نيجيريا",
            "points": 700,
            "aliases": []
          },
          {
            "text": "كينيا",
            "points": 800,
            "aliases": []
          },
          {
            "text": "جنوب أفريقيا",
            "points": 900,
            "aliases": []
          },
          {
            "text": "مدغشقر",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "إثيوبيا",
            "points": -100,
            "aliases": []
          },
          {
            "text": "غانا",
            "points": -300,
            "aliases": []
          },
          {
            "text": "الصومال",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا دولة في أوروبا",
        "answers": [
          {
            "text": "فرنسا",
            "points": 100,
            "aliases": []
          },
          {
            "text": "بريطانيا",
            "points": 200,
            "aliases": []
          },
          {
            "text": "إيطاليا",
            "points": 300,
            "aliases": []
          },
          {
            "text": "إسبانيا",
            "points": 400,
            "aliases": []
          },
          {
            "text": "ألمانيا",
            "points": 500,
            "aliases": []
          },
          {
            "text": "هولندا",
            "points": 600,
            "aliases": []
          },
          {
            "text": "سويسرا",
            "points": 700,
            "aliases": []
          },
          {
            "text": "البرتغال",
            "points": 800,
            "aliases": []
          },
          {
            "text": "بلجيكا",
            "points": 900,
            "aliases": []
          },
          {
            "text": "النمسا",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "النرويج",
            "points": -100,
            "aliases": []
          },
          {
            "text": "اليونان",
            "points": -300,
            "aliases": []
          },
          {
            "text": "بولندا",
            "points": -700,
            "aliases": []
          }
        ]
      }
    ]
  },
  {
    "id": "food",
    "name": "أكلات",
    "questions": [
      {
        "q": "سمّوا أكلة خليجية",
        "answers": [
          {
            "text": "مجبوس",
            "points": 100,
            "aliases": []
          },
          {
            "text": "كبسة",
            "points": 200,
            "aliases": []
          },
          {
            "text": "لقيمات",
            "points": 300,
            "aliases": []
          },
          {
            "text": "مطبق",
            "points": 400,
            "aliases": []
          },
          {
            "text": "هريس",
            "points": 500,
            "aliases": []
          },
          {
            "text": "جريش",
            "points": 600,
            "aliases": []
          },
          {
            "text": "مرقوق",
            "points": 700,
            "aliases": []
          },
          {
            "text": "ثريد",
            "points": 800,
            "aliases": []
          },
          {
            "text": "بلاليط",
            "points": 900,
            "aliases": []
          },
          {
            "text": "قرص عقيلي",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "مضغوط",
            "points": -100,
            "aliases": []
          },
          {
            "text": "عصيدة",
            "points": -300,
            "aliases": []
          },
          {
            "text": "مجبوس ربيان",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا فاكهة",
        "answers": [
          {
            "text": "موز",
            "points": 100,
            "aliases": []
          },
          {
            "text": "تفاح",
            "points": 200,
            "aliases": []
          },
          {
            "text": "برتقال",
            "points": 300,
            "aliases": []
          },
          {
            "text": "تمر",
            "points": 400,
            "aliases": []
          },
          {
            "text": "عنب",
            "points": 500,
            "aliases": []
          },
          {
            "text": "مانجو",
            "points": 600,
            "aliases": []
          },
          {
            "text": "فراولة",
            "points": 700,
            "aliases": []
          },
          {
            "text": "رمان",
            "points": 800,
            "aliases": []
          },
          {
            "text": "تين",
            "points": 900,
            "aliases": []
          },
          {
            "text": "سفرجل",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "بطيخ",
            "points": -100,
            "aliases": []
          },
          {
            "text": "أناناس",
            "points": -300,
            "aliases": []
          },
          {
            "text": "كيوي",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا خضاراً",
        "answers": [
          {
            "text": "خيار",
            "points": 100,
            "aliases": []
          },
          {
            "text": "طماطم",
            "points": 200,
            "aliases": []
          },
          {
            "text": "بصل",
            "points": 300,
            "aliases": []
          },
          {
            "text": "بطاطس",
            "points": 400,
            "aliases": []
          },
          {
            "text": "جزر",
            "points": 500,
            "aliases": []
          },
          {
            "text": "خس",
            "points": 600,
            "aliases": []
          },
          {
            "text": "كوسا",
            "points": 700,
            "aliases": []
          },
          {
            "text": "باذنجان",
            "points": 800,
            "aliases": []
          },
          {
            "text": "فلفل",
            "points": 900,
            "aliases": []
          },
          {
            "text": "بروكلي",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "ملفوف",
            "points": -100,
            "aliases": []
          },
          {
            "text": "سبانخ",
            "points": -300,
            "aliases": []
          },
          {
            "text": "قرنبيط",
            "points": -700,
            "aliases": []
          }
        ]
      }
    ]
  },
  {
    "id": "riddles",
    "name": "ألغاز",
    "questions": [
      {
        "q": "سمّوا شيئاً له أسنان ولا يعض",
        "answers": [
          {
            "text": "المشط",
            "points": 100,
            "aliases": []
          },
          {
            "text": "الشوكة",
            "points": 200,
            "aliases": []
          },
          {
            "text": "الفرشاة",
            "points": 300,
            "aliases": []
          },
          {
            "text": "المنشار",
            "points": 400,
            "aliases": []
          },
          {
            "text": "السحاب",
            "points": 500,
            "aliases": []
          },
          {
            "text": "المفتاح",
            "points": 600,
            "aliases": []
          },
          {
            "text": "الترس",
            "points": 700,
            "aliases": []
          },
          {
            "text": "الثوم",
            "points": 800,
            "aliases": []
          },
          {
            "text": "المسنن",
            "points": 900,
            "aliases": []
          },
          {
            "text": "العجلة المسننة",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "المبرد",
            "points": -100,
            "aliases": []
          },
          {
            "text": "المشط الخشبي",
            "points": -300,
            "aliases": []
          },
          {
            "text": "سكين الخبز",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا شيئاً نلبسه",
        "answers": [
          {
            "text": "ثوب",
            "points": 100,
            "aliases": []
          },
          {
            "text": "قميص",
            "points": 200,
            "aliases": []
          },
          {
            "text": "بنطلون",
            "points": 300,
            "aliases": []
          },
          {
            "text": "حذاء",
            "points": 400,
            "aliases": []
          },
          {
            "text": "جوارب",
            "points": 500,
            "aliases": []
          },
          {
            "text": "قبعة",
            "points": 600,
            "aliases": []
          },
          {
            "text": "عباءة",
            "points": 700,
            "aliases": []
          },
          {
            "text": "شماغ",
            "points": 800,
            "aliases": []
          },
          {
            "text": "بشت",
            "points": 900,
            "aliases": []
          },
          {
            "text": "عقال",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "جاكيت",
            "points": -100,
            "aliases": []
          },
          {
            "text": "فستان",
            "points": -300,
            "aliases": []
          },
          {
            "text": "معطف",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا شيئاً في المطبخ",
        "answers": [
          {
            "text": "ملعقة",
            "points": 100,
            "aliases": []
          },
          {
            "text": "صحن",
            "points": 200,
            "aliases": []
          },
          {
            "text": "كوب",
            "points": 300,
            "aliases": []
          },
          {
            "text": "سكين",
            "points": 400,
            "aliases": []
          },
          {
            "text": "قدر",
            "points": 500,
            "aliases": []
          },
          {
            "text": "فرن",
            "points": 600,
            "aliases": []
          },
          {
            "text": "ثلاجة",
            "points": 700,
            "aliases": []
          },
          {
            "text": "مغرفة",
            "points": 800,
            "aliases": []
          },
          {
            "text": "صينية",
            "points": 900,
            "aliases": []
          },
          {
            "text": "مبشرة",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "ميكروويف",
            "points": -100,
            "aliases": []
          },
          {
            "text": "غلاية",
            "points": -300,
            "aliases": []
          },
          {
            "text": "خلاط",
            "points": -700,
            "aliases": []
          }
        ]
      }
    ]
  },
  {
    "id": "animals",
    "name": "حيوانات",
    "questions": [
      {
        "q": "سمّوا حيواناً يعيش في البحر",
        "answers": [
          {
            "text": "سمكة",
            "points": 100,
            "aliases": []
          },
          {
            "text": "دولفين",
            "points": 200,
            "aliases": []
          },
          {
            "text": "حوت",
            "points": 300,
            "aliases": []
          },
          {
            "text": "قرش",
            "points": 400,
            "aliases": []
          },
          {
            "text": "سلطعون",
            "points": 500,
            "aliases": []
          },
          {
            "text": "أخطبوط",
            "points": 600,
            "aliases": []
          },
          {
            "text": "قنديل البحر",
            "points": 700,
            "aliases": []
          },
          {
            "text": "فرس البحر",
            "points": 800,
            "aliases": []
          },
          {
            "text": "سرطان البحر",
            "points": 900,
            "aliases": []
          },
          {
            "text": "فقمة",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "سلحفاة بحرية",
            "points": -100,
            "aliases": []
          },
          {
            "text": "نجم البحر",
            "points": -300,
            "aliases": []
          },
          {
            "text": "حبار",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا طائراً",
        "answers": [
          {
            "text": "حمامة",
            "points": 100,
            "aliases": []
          },
          {
            "text": "عصفور",
            "points": 200,
            "aliases": []
          },
          {
            "text": "دجاجة",
            "points": 300,
            "aliases": []
          },
          {
            "text": "بطة",
            "points": 400,
            "aliases": []
          },
          {
            "text": "صقر",
            "points": 500,
            "aliases": []
          },
          {
            "text": "نسر",
            "points": 600,
            "aliases": []
          },
          {
            "text": "بومة",
            "points": 700,
            "aliases": []
          },
          {
            "text": "ببغاء",
            "points": 800,
            "aliases": []
          },
          {
            "text": "نعامة",
            "points": 900,
            "aliases": []
          },
          {
            "text": "هدهد",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "غراب",
            "points": -100,
            "aliases": []
          },
          {
            "text": "بطريق",
            "points": -300,
            "aliases": []
          },
          {
            "text": "نورس",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا حيوان مزرعة",
        "answers": [
          {
            "text": "بقرة",
            "points": 100,
            "aliases": []
          },
          {
            "text": "غنم",
            "points": 200,
            "aliases": []
          },
          {
            "text": "دجاجة",
            "points": 300,
            "aliases": []
          },
          {
            "text": "ماعز",
            "points": 400,
            "aliases": []
          },
          {
            "text": "حصان",
            "points": 500,
            "aliases": []
          },
          {
            "text": "حمار",
            "points": 600,
            "aliases": []
          },
          {
            "text": "جمل",
            "points": 700,
            "aliases": []
          },
          {
            "text": "بطة",
            "points": 800,
            "aliases": []
          },
          {
            "text": "ديك",
            "points": 900,
            "aliases": []
          },
          {
            "text": "جاموس",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "أرنب",
            "points": -100,
            "aliases": []
          },
          {
            "text": "ديك رومي",
            "points": -300,
            "aliases": []
          },
          {
            "text": "بغل",
            "points": -700,
            "aliases": []
          }
        ]
      }
    ]
  },
  {
    "id": "deen",
    "name": "دين",
    "questions": [
      {
        "q": "سمّوا نبياً",
        "answers": [
          {
            "text": "محمد",
            "points": 100,
            "aliases": []
          },
          {
            "text": "موسى",
            "points": 200,
            "aliases": []
          },
          {
            "text": "عيسى",
            "points": 300,
            "aliases": []
          },
          {
            "text": "إبراهيم",
            "points": 400,
            "aliases": []
          },
          {
            "text": "نوح",
            "points": 500,
            "aliases": []
          },
          {
            "text": "يوسف",
            "points": 600,
            "aliases": []
          },
          {
            "text": "آدم",
            "points": 700,
            "aliases": []
          },
          {
            "text": "يونس",
            "points": 800,
            "aliases": []
          },
          {
            "text": "سليمان",
            "points": 900,
            "aliases": []
          },
          {
            "text": "داود",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "صالح",
            "points": -100,
            "aliases": []
          },
          {
            "text": "هود",
            "points": -300,
            "aliases": []
          },
          {
            "text": "شعيب",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا شيئاً من الصلاة",
        "answers": [
          {
            "text": "الوضوء",
            "points": 100,
            "aliases": []
          },
          {
            "text": "الأذان",
            "points": 200,
            "aliases": []
          },
          {
            "text": "الإقامة",
            "points": 300,
            "aliases": []
          },
          {
            "text": "الركوع",
            "points": 400,
            "aliases": []
          },
          {
            "text": "السجود",
            "points": 500,
            "aliases": []
          },
          {
            "text": "الفاتحة",
            "points": 600,
            "aliases": []
          },
          {
            "text": "التشهد",
            "points": 700,
            "aliases": []
          },
          {
            "text": "السلام",
            "points": 800,
            "aliases": []
          },
          {
            "text": "القبلة",
            "points": 900,
            "aliases": []
          },
          {
            "text": "المسجد",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "الإمام",
            "points": -100,
            "aliases": []
          },
          {
            "text": "المؤذن",
            "points": -300,
            "aliases": []
          },
          {
            "text": "التكبير",
            "points": -700,
            "aliases": []
          }
        ]
      }
    ]
  },
  {
    "id": "quran",
    "name": "قرآن كريم",
    "questions": [
      {
        "q": "سمّوا سورة",
        "answers": [
          {
            "text": "الفاتحة",
            "points": 100,
            "aliases": []
          },
          {
            "text": "البقرة",
            "points": 200,
            "aliases": []
          },
          {
            "text": "يس",
            "points": 300,
            "aliases": []
          },
          {
            "text": "الرحمن",
            "points": 400,
            "aliases": []
          },
          {
            "text": "الإخلاص",
            "points": 500,
            "aliases": []
          },
          {
            "text": "الفلق",
            "points": 600,
            "aliases": []
          },
          {
            "text": "الناس",
            "points": 700,
            "aliases": []
          },
          {
            "text": "الكهف",
            "points": 800,
            "aliases": []
          },
          {
            "text": "مريم",
            "points": 900,
            "aliases": []
          },
          {
            "text": "يوسف",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "الملك",
            "points": -100,
            "aliases": []
          },
          {
            "text": "النبأ",
            "points": -300,
            "aliases": []
          },
          {
            "text": "العلق",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا جزءاً أو اسماً من القرآن",
        "answers": [
          {
            "text": "جزء عم",
            "points": 100,
            "aliases": []
          },
          {
            "text": "جزء تبارك",
            "points": 200,
            "aliases": []
          },
          {
            "text": "الفاتحة",
            "points": 300,
            "aliases": []
          },
          {
            "text": "آية الكرسي",
            "points": 400,
            "aliases": []
          },
          {
            "text": "السبع المثاني",
            "points": 500,
            "aliases": []
          },
          {
            "text": "المصحف",
            "points": 600,
            "aliases": []
          },
          {
            "text": "السورة",
            "points": 700,
            "aliases": []
          },
          {
            "text": "الآية",
            "points": 800,
            "aliases": []
          },
          {
            "text": "البسملة",
            "points": 900,
            "aliases": []
          },
          {
            "text": "التفسير",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "التلاوة",
            "points": -100,
            "aliases": []
          },
          {
            "text": "الحفظ",
            "points": -300,
            "aliases": []
          },
          {
            "text": "التجويد",
            "points": -700,
            "aliases": []
          }
        ]
      }
    ]
  },
  {
    "id": "cars",
    "name": "سيارات",
    "questions": [
      {
        "q": "سمّوا ماركة سيارات",
        "answers": [
          {
            "text": "تويوتا",
            "points": 100,
            "aliases": []
          },
          {
            "text": "نيسان",
            "points": 200,
            "aliases": []
          },
          {
            "text": "هوندا",
            "points": 300,
            "aliases": []
          },
          {
            "text": "مرسيدس",
            "points": 400,
            "aliases": []
          },
          {
            "text": "بي إم",
            "points": 500,
            "aliases": []
          },
          {
            "text": "كيا",
            "points": 600,
            "aliases": []
          },
          {
            "text": "هيونداي",
            "points": 700,
            "aliases": []
          },
          {
            "text": "فورد",
            "points": 800,
            "aliases": []
          },
          {
            "text": "لكزس",
            "points": 900,
            "aliases": []
          },
          {
            "text": "شفروليه",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "أودي",
            "points": -100,
            "aliases": []
          },
          {
            "text": "فولفو",
            "points": -300,
            "aliases": []
          },
          {
            "text": "تسلا",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا شيئاً في السيارة",
        "answers": [
          {
            "text": "المقود",
            "points": 100,
            "aliases": []
          },
          {
            "text": "الفرامل",
            "points": 200,
            "aliases": []
          },
          {
            "text": "الإطار",
            "points": 300,
            "aliases": []
          },
          {
            "text": "المقعد",
            "points": 400,
            "aliases": []
          },
          {
            "text": "المرآة",
            "points": 500,
            "aliases": []
          },
          {
            "text": "المحرك",
            "points": 600,
            "aliases": []
          },
          {
            "text": "الحزام",
            "points": 700,
            "aliases": []
          },
          {
            "text": "الضوء",
            "points": 800,
            "aliases": []
          },
          {
            "text": "الباب",
            "points": 900,
            "aliases": []
          },
          {
            "text": "المفتاح",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "الزجاج",
            "points": -100,
            "aliases": []
          },
          {
            "text": "المساحات",
            "points": -300,
            "aliases": []
          },
          {
            "text": "البوق",
            "points": -700,
            "aliases": []
          }
        ]
      }
    ]
  },
  {
    "id": "sport",
    "name": "رياضة",
    "questions": [
      {
        "q": "سمّوا رياضة",
        "answers": [
          {
            "text": "كرة القدم",
            "points": 100,
            "aliases": []
          },
          {
            "text": "كرة السلة",
            "points": 200,
            "aliases": []
          },
          {
            "text": "كرة الطائرة",
            "points": 300,
            "aliases": []
          },
          {
            "text": "التنس",
            "points": 400,
            "aliases": []
          },
          {
            "text": "السباحة",
            "points": 500,
            "aliases": []
          },
          {
            "text": "الجري",
            "points": 600,
            "aliases": []
          },
          {
            "text": "الدراجات",
            "points": 700,
            "aliases": []
          },
          {
            "text": "الكاراتيه",
            "points": 800,
            "aliases": []
          },
          {
            "text": "الملاكمة",
            "points": 900,
            "aliases": []
          },
          {
            "text": "الجمباز",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "الغولف",
            "points": -100,
            "aliases": []
          },
          {
            "text": "الرماية",
            "points": -300,
            "aliases": []
          },
          {
            "text": "التجديف",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا شيئاً في الملعب",
        "answers": [
          {
            "text": "الكرة",
            "points": 100,
            "aliases": []
          },
          {
            "text": "المرمى",
            "points": 200,
            "aliases": []
          },
          {
            "text": "الشبكة",
            "points": 300,
            "aliases": []
          },
          {
            "text": "الحكم",
            "points": 400,
            "aliases": []
          },
          {
            "text": "الصافرة",
            "points": 500,
            "aliases": []
          },
          {
            "text": "الهدف",
            "points": 600,
            "aliases": []
          },
          {
            "text": "الفريق",
            "points": 700,
            "aliases": []
          },
          {
            "text": "اللاعب",
            "points": 800,
            "aliases": []
          },
          {
            "text": "الملعب",
            "points": 900,
            "aliases": []
          },
          {
            "text": "المدرج",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "القميص",
            "points": -100,
            "aliases": []
          },
          {
            "text": "الحذاء",
            "points": -300,
            "aliases": []
          },
          {
            "text": "المدرب",
            "points": -700,
            "aliases": []
          }
        ]
      }
    ]
  },
  {
    "id": "jobs",
    "name": "مهن",
    "questions": [
      {
        "q": "سمّوا مهنة",
        "answers": [
          {
            "text": "طبيب",
            "points": 100,
            "aliases": []
          },
          {
            "text": "معلم",
            "points": 200,
            "aliases": []
          },
          {
            "text": "مهندس",
            "points": 300,
            "aliases": []
          },
          {
            "text": "طيار",
            "points": 400,
            "aliases": []
          },
          {
            "text": "شرطي",
            "points": 500,
            "aliases": []
          },
          {
            "text": "طباخ",
            "points": 600,
            "aliases": []
          },
          {
            "text": "ممرض",
            "points": 700,
            "aliases": []
          },
          {
            "text": "صيدلي",
            "points": 800,
            "aliases": []
          },
          {
            "text": "سائق",
            "points": 900,
            "aliases": []
          },
          {
            "text": "محامي",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "نجار",
            "points": -100,
            "aliases": []
          },
          {
            "text": "حداد",
            "points": -300,
            "aliases": []
          },
          {
            "text": "خياط",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا مكان عمل",
        "answers": [
          {
            "text": "مستشفى",
            "points": 100,
            "aliases": []
          },
          {
            "text": "مدرسة",
            "points": 200,
            "aliases": []
          },
          {
            "text": "مطار",
            "points": 300,
            "aliases": []
          },
          {
            "text": "مطعم",
            "points": 400,
            "aliases": []
          },
          {
            "text": "محكمة",
            "points": 500,
            "aliases": []
          },
          {
            "text": "مصنع",
            "points": 600,
            "aliases": []
          },
          {
            "text": "مزرعة",
            "points": 700,
            "aliases": []
          },
          {
            "text": "صيدلية",
            "points": 800,
            "aliases": []
          },
          {
            "text": "مكتب",
            "points": 900,
            "aliases": []
          },
          {
            "text": "سوق",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "ورشة",
            "points": -100,
            "aliases": []
          },
          {
            "text": "ميناء",
            "points": -300,
            "aliases": []
          },
          {
            "text": "مسجد",
            "points": -700,
            "aliases": []
          }
        ]
      }
    ]
  },
  {
    "id": "history",
    "name": "تاريخ",
    "questions": [
      {
        "q": "سمّوا خليفة من الخلفاء الراشدين أو اسماً من التاريخ الإسلامي",
        "answers": [
          {
            "text": "أبو بكر",
            "points": 100,
            "aliases": []
          },
          {
            "text": "عمر",
            "points": 200,
            "aliases": []
          },
          {
            "text": "عثمان",
            "points": 300,
            "aliases": []
          },
          {
            "text": "علي",
            "points": 400,
            "aliases": []
          },
          {
            "text": "معاوية",
            "points": 500,
            "aliases": []
          },
          {
            "text": "هارون الرشيد",
            "points": 600,
            "aliases": []
          },
          {
            "text": "صلاح الدين",
            "points": 700,
            "aliases": []
          },
          {
            "text": "عمر بن عبد العزيز",
            "points": 800,
            "aliases": []
          },
          {
            "text": "خالد بن الوليد",
            "points": 900,
            "aliases": []
          },
          {
            "text": "طارق بن زياد",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "أبو عبيدة",
            "points": -100,
            "aliases": []
          },
          {
            "text": "سعد بن أبي وقاص",
            "points": -300,
            "aliases": []
          },
          {
            "text": "عمرو بن العاص",
            "points": -700,
            "aliases": []
          }
        ]
      },
      {
        "q": "سمّوا مدينة تاريخية",
        "answers": [
          {
            "text": "مكة",
            "points": 100,
            "aliases": []
          },
          {
            "text": "المدينة",
            "points": 200,
            "aliases": []
          },
          {
            "text": "القدس",
            "points": 300,
            "aliases": []
          },
          {
            "text": "بغداد",
            "points": 400,
            "aliases": []
          },
          {
            "text": "دمشق",
            "points": 500,
            "aliases": []
          },
          {
            "text": "القاهرة",
            "points": 600,
            "aliases": []
          },
          {
            "text": "قرطبة",
            "points": 700,
            "aliases": []
          },
          {
            "text": "غرناطة",
            "points": 800,
            "aliases": []
          },
          {
            "text": "إسطنبول",
            "points": 900,
            "aliases": []
          },
          {
            "text": "الكويت",
            "points": 1000,
            "aliases": []
          }
        ],
        "traps": [
          {
            "text": "البصرة",
            "points": -100,
            "aliases": []
          },
          {
            "text": "الكوفة",
            "points": -300,
            "aliases": []
          },
          {
            "text": "صنعاء",
            "points": -700,
            "aliases": []
          }
        ]
      }
    ]
  }
];

function thirtyLevels(easy, medium, hard) {
  return { easy, medium, hard };
}

window.LAMMA_THIRTY = [
  {
    "id": "general",
    "name": "معلومات عامة",
    "prompt": "اذكروا أشياء نعدها أو نعرفها",
    "levels": {
      "easy": [
        "يوم",
        "أسبوع",
        "شهر",
        "سنة",
        "ساعة",
        "دقيقة",
        "ليل",
        "نهار",
        "شمس",
        "قمر",
        "مطر",
        "بحر",
        "جبل",
        "نهر",
        "بيت",
        "مدرسة",
        "كتاب",
        "قلم",
        "باب",
        "شباك",
        "ماء",
        "نار",
        "هواء",
        "تراب",
        "ولد",
        "بنت",
        "أب",
        "أم",
        "أخ",
        "أخت"
      ],
      "medium": [
        "قارة",
        "محيط",
        "جزيرة",
        "صحراء",
        "غابة",
        "وادي",
        "كوكب",
        "نجمة",
        "فصل",
        "اتجاه",
        "خريطة",
        "علم",
        "عملة",
        "لغة",
        "مدينة",
        "قرية",
        "جسر",
        "طريق",
        "مطار",
        "ميناء",
        "سوق",
        "حديقة",
        "ملعب",
        "متحف",
        "مكتبة",
        "مستشفى",
        "مسجد",
        "جامعة",
        "مصنع",
        "مزرعة"
      ],
      "hard": [
        "خط الاستواء",
        "القطب الشمالي",
        "القطب الجنوبي",
        "مدار السرطان",
        "مدار الجدي",
        "الغلاف الجوي",
        "الجاذبية",
        "البركان",
        "الزلزال",
        "المد",
        "الجزر",
        "الشفق",
        "الواحة",
        "المضيق",
        "الخليج",
        "شبه الجزيرة",
        "الأرخبيل",
        "الهضبة",
        "السهل",
        "المنبع",
        "المصب",
        "الدلتا",
        "الكثبان",
        "خط الطول",
        "دائرة العرض",
        "البوصلة",
        "المنظار",
        "التلسكوب",
        "المجهر",
        "الأخدود"
      ]
    }
  },
  {
    "id": "countries",
    "name": "دول",
    "prompt": "اذكروا دولا",
    "levels": {
      "easy": [
        "الكويت",
        "السعودية",
        "الإمارات",
        "قطر",
        "البحرين",
        "عمان",
        "مصر",
        "الأردن",
        "العراق",
        "سوريا",
        "لبنان",
        "فلسطين",
        "اليمن",
        "المغرب",
        "الجزائر",
        "تونس",
        "ليبيا",
        "السودان",
        "تركيا",
        "إيران",
        "الهند",
        "باكستان",
        "فرنسا",
        "إيطاليا",
        "إسبانيا",
        "اليابان",
        "الصين",
        "أمريكا",
        "ألمانيا",
        "بريطانيا"
      ],
      "medium": [
        "موريتانيا",
        "الصومال",
        "جيبوتي",
        "جزر القمر",
        "أفغانستان",
        "بنغلاديش",
        "إندونيسيا",
        "ماليزيا",
        "تايلاند",
        "فيتنام",
        "كوريا",
        "روسيا",
        "أوكرانيا",
        "بولندا",
        "هولندا",
        "بلجيكا",
        "سويسرا",
        "النمسا",
        "اليونان",
        "البرتغال",
        "السويد",
        "النرويج",
        "البرازيل",
        "الأرجنتين",
        "المكسيك",
        "كندا",
        "أستراليا",
        "نيجيريا",
        "كينيا",
        "جنوب أفريقيا"
      ],
      "hard": [
        "بروناي",
        "بوتان",
        "نيبال",
        "سريلانكا",
        "المالديف",
        "منغوليا",
        "كازاخستان",
        "أوزبكستان",
        "تركمانستان",
        "قرغيزستان",
        "طاجيكستان",
        "أذربيجان",
        "أرمينيا",
        "جورجيا",
        "مولدوفا",
        "سلوفينيا",
        "كرواتيا",
        "البوسنة",
        "ألبانيا",
        "لاتفيا",
        "ليتوانيا",
        "إستونيا",
        "فيجي",
        "ساموا",
        "سورينام",
        "غويانا",
        "بنما",
        "كوستاريكا",
        "أيسلندا",
        "لوكسمبورغ"
      ]
    }
  },
  {
    "id": "flags",
    "name": "أعلام",
    "prompt": "اذكروا ألوانا أو رموزا تظهر في الأعلام",
    "levels": {
      "easy": [
        "أحمر",
        "أبيض",
        "أخضر",
        "أسود",
        "أزرق",
        "أصفر",
        "نجمة",
        "هلال",
        "شمس",
        "خط",
        "مربع",
        "دائرة",
        "مثلث",
        "صليب",
        "ورقة",
        "طائر",
        "أسد",
        "سيف",
        "نخلة",
        "بحر",
        "سماء",
        "أرض",
        "ذهب",
        "فضة",
        "برتقالي",
        "بنفسجي",
        "وردي",
        "بني",
        "رمادي",
        "كحلي"
      ],
      "medium": [
        "أرزة",
        "قيقب",
        "نسر",
        "تنين",
        "تاج",
        "درع",
        "رمح",
        "سنبلة",
        "غصن",
        "زيتون",
        "نجمة خماسية",
        "نجمة سداسية",
        "هلال ونجمة",
        "شمس كاملة",
        "شمس نصف",
        "خطوط أفقية",
        "خطوط عمودية",
        "مثلث جانبي",
        "مربع في الوسط",
        "دائرة حمراء",
        "سيف عربي",
        "نخلة وسيفان",
        "أسد ودرع",
        "طائر حر",
        "جبل",
        "نهر",
        "مرساة",
        "عجلة",
        "كتاب",
        "شعلة"
      ],
      "hard": [
        "أرزة لبنان",
        "قيقب كندا",
        "شمس اليابان",
        "نجمة المغرب",
        "هلال تركيا",
        "أرزة خضراء",
        "تنين ويلز",
        "نسر ألبانيا",
        "أسد سريلانكا",
        "سيف السعودية",
        "نخلة وسيوف",
        "شبه منحرف أسود",
        "مثلث أحمر",
        "نجمة خضراء",
        "شمس صفراء",
        "هلال أبيض",
        "خطوط الكويت",
        "علم الأمم",
        "علم الأولمبياد",
        "ورقة خضراء",
        "تاج ملكي",
        "درع أزرق",
        "مرساة بحرية",
        "سنبلة قمح",
        "غصن زيتون",
        "شعلة نار",
        "كتاب مفتوح",
        "جبل أبيض",
        "نجمة واحدة",
        "هلال واحد"
      ]
    }
  },
  {
    "id": "geo",
    "name": "جغرافيا",
    "prompt": "اذكروا أماكن أو أشكال تضاريس",
    "levels": {
      "easy": [
        "بحر",
        "نهر",
        "جبل",
        "وادي",
        "صحراء",
        "جزيرة",
        "غابة",
        "سهل",
        "تل",
        "بحيرة",
        "شاطئ",
        "مغارة",
        "واحة",
        "رمل",
        "صخر",
        "ثلج",
        "مطر",
        "سحاب",
        "ريح",
        "شمس",
        "قمر",
        "نجمة",
        "سماء",
        "أرض",
        "طريق",
        "جسر",
        "ميناء",
        "مدينة",
        "قرية",
        "مزرعة"
      ],
      "medium": [
        "محيط",
        "قارة",
        "مضيق",
        "خليج",
        "هضبة",
        "بركان",
        "شلال",
        "دلتا",
        "منبع",
        "مصب",
        "كثيب",
        "سبخة",
        "مستنقع",
        "مرج",
        "ساحل",
        "رأس بحري",
        "شبه جزيرة",
        "أرخبيل",
        "قناة",
        "سد",
        "واحة نخيل",
        "غابة مطيرة",
        "صحراء رملية",
        "جبل جليدي",
        "نهر جاف",
        "بحيرة مالحة",
        "كهف",
        "وادي جاف",
        "سهل فيضي",
        "جزيرة مرجانية"
      ],
      "hard": [
        "خط الاستواء",
        "القطب",
        "مدار",
        "أخدود",
        "فوهة",
        "حمم",
        "شعاب مرجانية",
        "مد وجزر",
        "تيار بحري",
        "غلاف جوي",
        "طبقة أوزون",
        "صفائح",
        "صدع",
        "حت",
        "ترسيب",
        "دلتا النيل",
        "مضيق هرمز",
        "باب المندب",
        "قناة السويس",
        "جبل طارق",
        "الربع الخالي",
        "إفرست",
        "الأمازون",
        "الصحراء الكبرى",
        "البحر الميت",
        "بحيرة فيكتوريا",
        "نهر النيل",
        "جبال الألب",
        "الهيمالايا",
        "وادي الرمة"
      ]
    }
  },
  {
    "id": "history",
    "name": "تاريخ",
    "prompt": "اذكروا أشياء أو أناسا من التاريخ",
    "levels": {
      "easy": [
        "ملك",
        "أمير",
        "شيخ",
        "قائد",
        "جيش",
        "قلعة",
        "سور",
        "سفينة",
        "حصان",
        "سيف",
        "رمح",
        "درع",
        "خيمة",
        "سوق قديم",
        "رسالة",
        "ختم",
        "عملة قديمة",
        "كتاب قديم",
        "مسجد قديم",
        "بيت قديم",
        "طريق قديم",
        "بئر",
        "نخلة",
        "قافلة",
        "ميناء قديم",
        "مدرسة قديمة",
        "حكاية",
        "تراث",
        "متحف",
        "أثر"
      ],
      "medium": [
        "خليفة",
        "سلطان",
        "والي",
        "قاضي قديم",
        "رحالة",
        "تاجر",
        "بحار قديم",
        "معركة",
        "صلح",
        "فتح",
        "هجرة",
        "بيعة",
        "ديوان",
        "بريد قديم",
        "منارة",
        "حصن",
        "بوابة",
        "سوق القيصرية",
        "درب",
        "واحة تجارة",
        "طريق الحرير",
        "سفينة شراعية",
        "أسطول",
        "راية",
        "طبول",
        "منجنيق",
        "خندق",
        "معاهدة",
        "استقلال",
        "دستور"
      ],
      "hard": [
        "معركة بدر",
        "معركة أحد",
        "فتح مكة",
        "صلح الحديبية",
        "القادسية",
        "حطين",
        "عين جالوت",
        "سقوط بغداد",
        "فتح الأندلس",
        "سقوط غرناطة",
        "طريق البخور",
        "بيت الحكمة",
        "الأندلس",
        "الدولة الأموية",
        "الدولة العباسية",
        "الدولة العثمانية",
        "استقلال الكويت",
        "سور الكويت",
        "بوابة المقصب",
        "ديوانية قديمة",
        "الغوص",
        "السدو",
        "الفريج",
        "النوخذة",
        "الطباب",
        "القطيف",
        "كاظمة",
        "القرين",
        "معركة الرقة",
        "معركة الجهراء"
      ]
    }
  },
  {
    "id": "science",
    "name": "علوم",
    "prompt": "اذكروا أشياء من العلوم",
    "levels": {
      "easy": [
        "شمس",
        "قمر",
        "نجمة",
        "أرض",
        "ماء",
        "هواء",
        "نار",
        "نبات",
        "حيوان",
        "إنسان",
        "عين",
        "أذن",
        "قلب",
        "يد",
        "عظم",
        "دم",
        "طعام",
        "نمو",
        "بذرة",
        "ورقة",
        "جذر",
        "زهرة",
        "مطر",
        "سحاب",
        "ظل",
        "ضوء",
        "صوت",
        "حرارة",
        "برودة",
        "مغناطيس"
      ],
      "medium": [
        "كوكب",
        "مجرة",
        "جاذبية",
        "أكسجين",
        "كربون",
        "خلية",
        "عضو",
        "هيكل",
        "عضلة",
        "رئة",
        "معدة",
        "دماغ",
        "طاقة",
        "كهرباء",
        "دائرة",
        "معدن",
        "غاز",
        "سائل",
        "صلب",
        "تبخر",
        "تكاثف",
        "تجمد",
        "انصهار",
        "احتراق",
        "تمثيل ضوئي",
        "سلسلة غذائية",
        "بيئة",
        "مناخ",
        "طقس",
        "تجربة"
      ],
      "hard": [
        "ذرة",
        "جزيء",
        "بروتون",
        "نيوترون",
        "إلكترون",
        "حمض",
        "قاعدة",
        "تفاعل",
        "سرعة",
        "قوة",
        "طاقة حركية",
        "طاقة كامنة",
        "موجة",
        "تردد",
        "عدسة",
        "منشور",
        "انعكاس",
        "انكسار",
        "دورة الماء",
        "طبقة الأرض",
        "وشاح",
        "قشرة",
        "لب",
        "حمض نووي",
        "وراثة",
        "تطور",
        "نظام شمسي",
        "ثقب أسود",
        "مذنب",
        "نيزك"
      ]
    }
  },
  {
    "id": "sport",
    "name": "رياضة",
    "prompt": "اذكروا رياضات أو أشياء في الملعب",
    "levels": {
      "easy": [
        "كرة قدم",
        "كرة سلة",
        "كرة طائرة",
        "تنس",
        "سباحة",
        "جري",
        "مشي",
        "دراجة",
        "ملعب",
        "مرمى",
        "شبكة",
        "كرة",
        "حكم",
        "فريق",
        "هدف",
        "نقطة",
        "شوط",
        "تدريب",
        "مدرب",
        "لاعب",
        "حارس",
        "قميص",
        "حذاء",
        "صافرة",
        "جمهور",
        "كأس",
        "ميدالية",
        "سباق",
        "قفز",
        "رمي"
      ],
      "medium": [
        "يد",
        "طاولة",
        "ريشة",
        "غولف",
        "ملاكمة",
        "مصارعة",
        "جودو",
        "كاراتيه",
        "فروسية",
        "رماية",
        "تجديف",
        "شراع",
        "تزلج",
        "جمباز",
        "رفع أثقال",
        "ماراثون",
        "تابع",
        "وثب",
        "زانة",
        "قرص",
        "رمح رياضي",
        "مطرقة",
        "سباحة حرة",
        "ظهر",
        "صدر",
        "فراشة",
        "كرة ماء",
        "هوكي",
        "بيسبول",
        "كريكيت"
      ],
      "hard": [
        "بنتاثلون",
        "عشاري",
        "ترايثلون",
        "مبارزة",
        "رماية قوس",
        "كانوي",
        "كاياك",
        "غطس",
        "باليه مائي",
        "تزلج فني",
        "هوكي جليد",
        "كيرلنغ",
        "بياتلون",
        "تزلج ريفي",
        "قفز تزلج",
        "دراجات مضمار",
        "دراجات طريق",
        "موتوكروس",
        "فورمولا",
        "رالي",
        "بولو",
        "اسكواش",
        "بادل",
        "كرة قدم صالات",
        "كرة شاطئية",
        "يد شاطئية",
        "كرة طائرة شاطئية",
        "تسلق",
        "مظلات",
        "غوص"
      ]
    }
  },
  {
    "id": "food",
    "name": "أكلات",
    "prompt": "اذكروا أكلات",
    "levels": {
      "easy": [
        "مجبوس",
        "كبسة",
        "مندي",
        "برياني",
        "شاورما",
        "فلافل",
        "حمص",
        "تبولة",
        "فتوش",
        "كباب",
        "سمبوسة",
        "ورق عنب",
        "محشي",
        "ملوخية",
        "فتة",
        "منسف",
        "مطبق",
        "هريس",
        "ثريد",
        "لقيمات",
        "بيتزا",
        "برغر",
        "مكرونة",
        "شوربة",
        "سلطة",
        "بيض",
        "جبن",
        "خبز",
        "رز",
        "دجاج"
      ],
      "medium": [
        "جريش",
        "مرقوق",
        "بلاليط",
        "عصيدة",
        "قرص عقيلي",
        "مضغوط",
        "مموش",
        "صالونة",
        "مرق",
        "مشاوي",
        "كفتة",
        "مسخن",
        "مقلوبة",
        "مضبي",
        "شيش طاووق",
        "سمبوسك",
        "كبة",
        "فتوش لبناني",
        "منسف أردني",
        "كسكس",
        "طاجين",
        "ملوخية مصرية",
        "كشري",
        "فول",
        "طعمية",
        "محشي كوسة",
        "ورق عنب حامض",
        "صالونة سمك",
        "مجبوس ربيان",
        "مطبق زبيدي"
      ],
      "hard": [
        "مضروبة",
        "تشريبة",
        "خبيصة",
        "ساقو",
        "محلبية",
        "أم علي",
        "بسبوسة",
        "كنافة",
        "قطايف",
        "بقلاوة",
        "معمول",
        "غريبة",
        "درابيل",
        "رهش",
        "حلقوم",
        "مدكوك",
        "عصيدة تمر",
        "هريس أبيض",
        "جريش لبن",
        "مرقوق قرع",
        "مجبوس هامور",
        "عيش أحمر",
        "قبوط",
        "مموش ربيان",
        "ثريد دجاج",
        "قرص عقيلي هيل",
        "لقيمات دبس",
        "بلاليط زعفران",
        "مضروبة دجاج",
        "كبسة حاشي"
      ]
    }
  },
  {
    "id": "animals",
    "name": "حيوانات",
    "prompt": "اذكروا حيوانات",
    "levels": {
      "easy": [
        "أسد",
        "نمر",
        "فيل",
        "زرافة",
        "حصان",
        "جمل",
        "بقرة",
        "غنم",
        "ماعز",
        "قط",
        "كلب",
        "أرنب",
        "دب",
        "قرد",
        "غزال",
        "حمار",
        "فأر",
        "دجاجة",
        "بطة",
        "حمامة",
        "سمكة",
        "قرش",
        "دولفين",
        "ثعبان",
        "سلحفاة",
        "ضفدع",
        "ذئب",
        "ثعلب",
        "كنغر",
        "تمساح"
      ],
      "medium": [
        "فهد",
        "سنجاب",
        "قنفذ",
        "خفاش",
        "بغل",
        "سحلية",
        "بطريق",
        "نعامة",
        "بجعة",
        "طاووس",
        "ببغاء",
        "نسر",
        "صقر",
        "غراب",
        "حوت",
        "فقمة",
        "أخطبوط",
        "سلطعون",
        "جمبري",
        "وحيد القرن",
        "فرس النهر",
        "جاموس",
        "لاما",
        "باندا",
        "كوالا",
        "راكون",
        "ظبي",
        "وعل",
        "ضبع",
        "ابن آوى"
      ],
      "hard": [
        "وشق",
        "آكل النمل",
        "خلد الماء",
        "شيهم",
        "كسلان",
        "ليمور",
        "تابير",
        "مها",
        "أيل",
        "قاقم",
        "غرير",
        "فنك",
        "بجع",
        "طنان",
        "نورس",
        "بومة",
        "هدهد",
        "لقلق",
        "حبار",
        "قنديل",
        "نجم البحر",
        "فرس البحر",
        "سمكة المهرج",
        "كوبرا",
        "حرباء",
        "إغوانا",
        "سمندل",
        "علجوم",
        "سرطان",
        "فقمة الفراء"
      ]
    }
  },
  {
    "id": "cars",
    "name": "سيارات",
    "prompt": "اذكروا أشياء أو ماركات سيارات",
    "levels": {
      "easy": [
        "سيارة",
        "باب",
        "عجلة",
        "مقود",
        "مقعد",
        "زجاج",
        "مرآة",
        "ضوء",
        "فرامل",
        "بنزين",
        "مفتاح",
        "حزام",
        "موقف",
        "طريق",
        "إشارة",
        "محطة",
        "سائق",
        "راكب",
        "صندوق",
        "محرك",
        "زيت",
        "ماء الرديتر",
        "مساحات",
        "بوق",
        "لوحة",
        "إطار",
        "جنط",
        "صدام",
        "شنطة",
        "سقف"
      ],
      "medium": [
        "تويوتا",
        "نيسان",
        "هوندا",
        "هيونداي",
        "كيا",
        "فورد",
        "شفروليه",
        "مرسيدس",
        "بي إم",
        "أودي",
        "لكزس",
        "مازدا",
        "ميتسوبيشي",
        "جيب",
        "لاندكروزر",
        "باترول",
        "كامري",
        "التيما",
        "سوناتا",
        "سبورتاج",
        "يوكن",
        "تاهو",
        "سييرا",
        "رام",
        "فولكس",
        "بيجو",
        "رينو",
        "سوزوكي",
        "إنفينيتي",
        "كاديلاك"
      ],
      "hard": [
        "بورشه",
        "فيراري",
        "لامبورغيني",
        "بنتلي",
        "رولز رويس",
        "مازيراتي",
        "أستون مارتن",
        "جاكوار",
        "تسلا",
        "لوسيد",
        "بوجاتي",
        "مكلارين",
        "ألفا روميو",
        "فولفو",
        "سكودا",
        "سيات",
        "ميني",
        "سمارت",
        "جيب رانجلر",
        "ديفندر",
        "جي كلاس",
        "اس كلاس",
        "تيربو",
        "هايبرد",
        "كهربائية",
        "دفع رباعي",
        "كشف",
        "ساب",
        "إنفينيتي",
        "كاديلاك"
      ]
    }
  },
  {
    "id": "deen",
    "name": "دين",
    "prompt": "اذكروا أشياء من الدين",
    "levels": {
      "easy": [
        "صلاة",
        "صوم",
        "زكاة",
        "حج",
        "مسجد",
        "قرآن",
        "دعاء",
        "وضوء",
        "قبلة",
        "إمام",
        "مؤذن",
        "جمعة",
        "عيد",
        "صدقة",
        "ذكر",
        "تسبيح",
        "استغفار",
        "سلام",
        "بر",
        "صدق",
        "أمانة",
        "رحمة",
        "صبر",
        "شكر",
        "توبة",
        "جنة",
        "ملائكة",
        "نبي",
        "رسول",
        "صحابي"
      ],
      "medium": [
        "فجر",
        "ظهر",
        "عصر",
        "مغرب",
        "عشاء",
        "وتر",
        "تراويح",
        "سحور",
        "إفطار",
        "عمرة",
        "طواف",
        "سعي",
        "إحرام",
        "تلبية",
        "خطبة",
        "أذان",
        "إقامة",
        "ركعة",
        "سجود",
        "ركوع",
        "تشهد",
        "فاتحة",
        "مصحف",
        "تفسير",
        "حديث",
        "سنة",
        "فقه",
        "سيرة",
        "صحابة",
        "تابعون"
      ],
      "hard": [
        "تهجد",
        "ضحى",
        "استسقاء",
        "كسوف",
        "جنازة",
        "اعتكاف",
        "زكاة الفطر",
        "هدي",
        "أضحية",
        "عقيقة",
        "نذر",
        "يمين",
        "كفارة",
        "محرم",
        "ميقات",
        "مزدلفة",
        "عرفات",
        "منى",
        "جمرات",
        "طواف الوداع",
        "صفا",
        "مروة",
        "حجر أسود",
        "مقام إبراهيم",
        "زمزم",
        "روضة",
        "محراب",
        "منبر",
        "مئذنة",
        "قبلة المسجد"
      ]
    }
  },
  {
    "id": "stories",
    "name": "قصص إسلامية",
    "prompt": "اذكروا أنبياء أو أسماء من القصص",
    "levels": {
      "easy": [
        "آدم",
        "نوح",
        "إبراهيم",
        "إسماعيل",
        "إسحاق",
        "يعقوب",
        "يوسف",
        "موسى",
        "هارون",
        "داود",
        "سليمان",
        "يونس",
        "أيوب",
        "عيسى",
        "محمد",
        "مريم",
        "هاجر",
        "آسية",
        "فرعون",
        "سفينة",
        "حوت",
        "نار",
        "بئر",
        "عصا",
        "بحر",
        "جبل",
        "كهف",
        "طوفان",
        "رؤيا",
        "دعاء"
      ],
      "medium": [
        "هود",
        "صالح",
        "لوط",
        "شعيب",
        "إدريس",
        "زكريا",
        "يحيى",
        "إلياس",
        "اليسع",
        "ذو الكفل",
        "هامان",
        "قارون",
        "جالوت",
        "طالوت",
        "بلقيس",
        "هدهد سليمان",
        "ناقة صالح",
        "كبش إسماعيل",
        "قميص يوسف",
        "عرش بلقيس",
        "تابوت",
        "من",
        "سلوى",
        "عصا موسى",
        "يد بيضاء",
        "فلق البحر",
        "نار إبراهيم",
        "سفينة نوح",
        "حوت يونس",
        "بئر يوسف"
      ],
      "hard": [
        "أصحاب الكهف",
        "أصحاب الفيل",
        "أصحاب الأخدود",
        "أصحاب الجنة",
        "صاحب الجنتين",
        "ذو القرنين",
        "لقمان",
        "مريم ابنة عمران",
        "امرأة فرعون",
        "امرأة نوح",
        "امرأة لوط",
        "أم موسى",
        "أخت موسى",
        "يعقوب الحزين",
        "يوسف الصديق",
        "موسى الكليم",
        "إبراهيم الخليل",
        "نوح الشيخ",
        "يونس الصابر",
        "أيوب الصابر",
        "سليمان الملك",
        "داود الزبور",
        "عيسى المسيح",
        "يحيى الحصور",
        "زكريا المحراب",
        "إسماعيل الذبيح",
        "هاجر السعي",
        "آسية الصابرة",
        "مؤمن آل فرعون",
        "صاحب موسى"
      ]
    }
  },
  {
    "id": "quran",
    "name": "قرآن كريم",
    "prompt": "اذكروا سورا أو أشياء من القرآن",
    "levels": {
      "easy": [
        "الفاتحة",
        "البقرة",
        "آل عمران",
        "النساء",
        "المائدة",
        "الأنعام",
        "الأعراف",
        "الأنفال",
        "التوبة",
        "يونس",
        "هود",
        "يوسف",
        "الرعد",
        "إبراهيم",
        "الحجر",
        "النحل",
        "الإسراء",
        "الكهف",
        "مريم",
        "طه",
        "الأنبياء",
        "الحج",
        "المؤمنون",
        "النور",
        "الفرقان",
        "الشعراء",
        "النمل",
        "القصص",
        "العنكبوت",
        "الروم"
      ],
      "medium": [
        "يس",
        "الرحمن",
        "الواقعة",
        "الملك",
        "القلم",
        "الحاقة",
        "المعارج",
        "نوح",
        "الجن",
        "المزمل",
        "المدثر",
        "القيامة",
        "الإنسان",
        "المرسلات",
        "النبأ",
        "النازعات",
        "عبس",
        "التكوير",
        "الانفطار",
        "المطففين",
        "الانشقاق",
        "البروج",
        "الطارق",
        "الأعلى",
        "الغاشية",
        "الفجر",
        "البلد",
        "الشمس",
        "الليل",
        "الضحى"
      ],
      "hard": [
        "يونس",
        "هود",
        "يوسف",
        "الرعد",
        "إبراهيم",
        "الحجر",
        "النحل",
        "الإسراء",
        "الكهف",
        "مريم",
        "طه",
        "الأنبياء",
        "الحج",
        "المؤمنون",
        "النور",
        "الفرقان",
        "الشعراء",
        "النمل",
        "القصص",
        "العنكبوت",
        "الروم",
        "لقمان",
        "السجدة",
        "الأحزاب",
        "سبأ",
        "فاطر",
        "يس",
        "الصافات",
        "ص",
        "الزمر"
      ]
    }
  },
  {
    "id": "home",
    "name": "البيت",
    "prompt": "اذكروا أشياء في البيت",
    "levels": {
      "easy": [
        "سرير",
        "كرسي",
        "طاولة",
        "ثلاجة",
        "فرن",
        "غسالة",
        "تلفاز",
        "مكيف",
        "مروحة",
        "سجادة",
        "ستارة",
        "مصباح",
        "مرآة",
        "خزانة",
        "وسادة",
        "بطانية",
        "صحن",
        "كوب",
        "ملعقة",
        "سكين",
        "قدر",
        "مكنسة",
        "صابون",
        "منشفة",
        "ساعة",
        "مفتاح",
        "باب",
        "شباك",
        "هاتف",
        "ممسحة"
      ],
      "medium": [
        "ميكروويف",
        "خلاط",
        "محمصة",
        "غلاية",
        "مكواة",
        "سخان",
        "شفاط",
        "برادة",
        "مجفف",
        "كنبة",
        "مكتب",
        "رف",
        "شماعة",
        "سلة",
        "صندوق",
        "مزهرية",
        "لوحة",
        "مفرش",
        "شرشف",
        "لحاف",
        "منبه",
        "شاحن",
        "ريموت",
        "لمبة",
        "فيش",
        "مطفأة",
        "غسالة صحون",
        "طاولة طعام",
        "سجادة صلاة",
        "مكنسة كهربائية"
      ],
      "hard": [
        "قدر ضغط",
        "هاون",
        "مبشرة",
        "مصفاة",
        "نشابة",
        "ميزان مطبخ",
        "ترمس",
        "صينية فرن",
        "مغرفة",
        "فتاحة علب",
        "مبخرة",
        "منشر غسيل",
        "مكواة بخار",
        "جرس باب",
        "عين سحرية",
        "مقبض باب",
        "مفصلة",
        "ستارة حمام",
        "ليفة",
        "فرشاة أسنان",
        "مشط",
        "مجفف شعر",
        "ميزان حرارة",
        "علبة إسعاف",
        "طفاية حريق",
        "مبخر",
        "علاقة ملابس",
        "قطاعة",
        "ملعقة خشب",
        "صندوق عدة"
      ]
    }
  },
  {
    "id": "jobs",
    "name": "مهن",
    "prompt": "اذكروا مهنا",
    "levels": {
      "easy": [
        "طبيب",
        "مهندس",
        "معلم",
        "طيار",
        "شرطي",
        "طباخ",
        "نجار",
        "حداد",
        "خياط",
        "سائق",
        "محامي",
        "صيدلي",
        "ممرض",
        "محاسب",
        "صحفي",
        "مصور",
        "مزارع",
        "صياد",
        "حلاق",
        "جزار",
        "خباز",
        "كهربائي",
        "سباك",
        "بحار",
        "جندي",
        "قاضي",
        "مترجم",
        "مذيع",
        "رسام",
        "موسيقي"
      ],
      "medium": [
        "جراح",
        "مبرمج",
        "مصمم",
        "مدير",
        "بائع",
        "ميكانيكي",
        "لحام",
        "دهان",
        "بناء",
        "حارس",
        "إطفائي",
        "مسعف",
        "مضيف",
        "مرشد",
        "مدرب",
        "حكم",
        "معلق",
        "مؤلف",
        "مخرج",
        "ممثل",
        "طبيب أسنان",
        "سائق شاحنة",
        "أمين صندوق",
        "مندوب",
        "سكرتير",
        "محلل",
        "عامل نظافة",
        "حفار",
        "مذيع رياضي",
        "مصور صحفي"
      ],
      "hard": [
        "طبيب تخدير",
        "أخصائي أشعة",
        "مساح",
        "جيولوجي",
        "فلكي",
        "أمين مكتبة",
        "مرمم",
        "خطاط",
        "صائغ",
        "ساعاتي",
        "عطار",
        "دباغ",
        "نساج",
        "غواص",
        "مراقب جوي",
        "فني مختبر",
        "أخصائي تغذية",
        "معالج طبيعي",
        "أخصائي نطق",
        "كاتب عدل",
        "مأمور جمارك",
        "مفتش",
        "فاحص جنائي",
        "خبير بصمات",
        "رسام كاريكاتير",
        "نقاش",
        "حداد سفن",
        "مرشد بحري",
        "موثق",
        "محكم"
      ]
    }
  },
  {
    "id": "cartoon",
    "name": "كرتون",
    "prompt": "اذكروا أسماء أو أشياء من الكرتون",
    "levels": {
      "easy": [
        "توم",
        "جيري",
        "ميكي",
        "بطوط",
        "سبونج بوب",
        "بسيط",
        "كونان",
        "ماجد",
        "عدنان",
        "لينا",
        "سندباد",
        "علاء الدين",
        "سمبا",
        "بوكيمون",
        "دورا",
        "نيمو",
        "شريك",
        "باغز باني",
        "ميكي ماوس",
        "سوبرمان",
        "باتمان",
        "سندريلا",
        "علاء",
        "ياسمين",
        "الأسد الملك",
        "النمر الوردي",
        "توم وجيري",
        "سلاحف النينجا",
        "السنافر",
        "دورايمون"
      ],
      "medium": [
        "باغز",
        "سكوبي دو",
        "شون",
        "غارفيلد",
        "سنوبي",
        "دامبو",
        "بينوكيو",
        "سندريلا",
        "بيتر بان",
        "طرزان",
        "مولان",
        "هرقل",
        "إلسا",
        "آنا",
        "أولاف",
        "باز يطير",
        "وودي",
        "نيمو",
        "دوري",
        "كابتن ماجد",
        "ياسين",
        "عدنان ولينا",
        "غريندايزر",
        "مازنجر",
        "هايدي",
        "فلونة",
        "النمر المقنع",
        "ريمي",
        "عهد الأصدقاء",
        "سابق ولاحق"
      ],
      "hard": [
        "هايدي",
        "فلونة",
        "سنان",
        "النمر المقنع",
        "الرجل الحديدي",
        "الرجل العنكبوت",
        "باتمان",
        "سوبرمان",
        "فلاش",
        "أكوامان",
        "هالك",
        "ثور",
        "غامبول",
        "فين",
        "جيك",
        "ستيفن",
        "بنات القوة",
        "مختبر دكستر",
        "كرتون نتورك",
        "سبيستون",
        "افتح يا سمسم",
        "المحقق كونان",
        "القناص",
        "ريمي",
        "عهد",
        "لولو الصغيرة",
        "عدنان",
        "عبسي",
        "بسام",
        "وودي نقار الخشب"
      ]
    }
  }
];

window.LAMMA_ORDER = [
  {
    "id": "general",
    "name": "معلومات عامة",
    "levels": {
      "easy": [
        {
          "q": "رتبوا من الأصغر إلى الأكبر",
          "items": [
            "ثانية",
            "دقيقة",
            "ساعة",
            "يوم"
          ]
        },
        {
          "q": "رتبوا اليوم",
          "items": [
            "صباح",
            "ظهر",
            "عصر",
            "ليل"
          ]
        },
        {
          "q": "رتبوا الأعداد",
          "items": [
            "واحد",
            "اثنان",
            "ثلاثة",
            "أربعة"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا الفصول",
          "items": [
            "ربيع",
            "صيف",
            "خريف",
            "شتاء"
          ]
        },
        {
          "q": "رتبوا من الأصغر",
          "items": [
            "أسبوع",
            "شهر",
            "سنة",
            "قرن"
          ]
        },
        {
          "q": "رتبوا الوجبات",
          "items": [
            "فطور",
            "غداء",
            "عصرونية",
            "عشاء"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا الكواكب من الأقرب إلى الشمس",
          "items": [
            "عطارد",
            "الزهرة",
            "الأرض",
            "المريخ"
          ]
        },
        {
          "q": "رتبوا من الأصغر إلى الأكبر",
          "items": [
            "ثانية",
            "دقيقة",
            "ساعة",
            "يوم"
          ]
        },
        {
          "q": "رتبوا وحدات العد من الأصغر",
          "items": [
            "آحاد",
            "عشرات",
            "مئات",
            "آلاف"
          ]
        }
      ]
    }
  },
  {
    "id": "countries",
    "name": "دول",
    "levels": {
      "easy": [
        {
          "q": "رتبوا من الأقرب إلى الكويت",
          "items": [
            "السعودية",
            "مصر",
            "فرنسا",
            "اليابان"
          ]
        },
        {
          "q": "رتبوا من الأصغر مساحة تقريبا",
          "items": [
            "البحرين",
            "قطر",
            "الكويت",
            "السعودية"
          ]
        },
        {
          "q": "رتبوا دول الخليج من الشمال",
          "items": [
            "الكويت",
            "البحرين",
            "قطر",
            "عمان"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا العواصم من الغرب",
          "items": [
            "الرباط",
            "القاهرة",
            "الكويت",
            "طوكيو"
          ]
        },
        {
          "q": "رتبوا من الغرب إلى الشرق",
          "items": [
            "المغرب",
            "مصر",
            "الكويت",
            "الهند"
          ]
        },
        {
          "q": "رتبوا دولا عربية من الغرب",
          "items": [
            "المغرب",
            "تونس",
            "مصر",
            "الكويت"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا عواصم من الغرب",
          "items": [
            "لشبونة",
            "مدريد",
            "باريس",
            "برلين"
          ]
        },
        {
          "q": "رتبوا من الأصغر مساحة",
          "items": [
            "سنغافورة",
            "الكويت",
            "اليابان",
            "الهند"
          ]
        },
        {
          "q": "رتبوا دولا حسب القارة من الغرب",
          "items": [
            "البرازيل",
            "المغرب",
            "الكويت",
            "اليابان"
          ]
        }
      ]
    }
  },
  {
    "id": "flags",
    "name": "أعلام",
    "levels": {
      "easy": [
        {
          "q": "رتبوا خطوات رفع العلم",
          "items": [
            "اختيار المكان",
            "تثبيت السارية",
            "رفع العلم",
            "التحية"
          ]
        },
        {
          "q": "رتبوا خطوات رفع العلم",
          "items": [
            "طي العلم",
            "ربط الحبل",
            "الرفع",
            "التحية"
          ]
        },
        {
          "q": "رتبوا من الأصغر",
          "items": [
            "علم يد",
            "علم بيت",
            "علم مدرسة",
            "علم دولة"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا صناعة العلم",
          "items": [
            "رسم العلم",
            "تلوينه",
            "خياطته",
            "رفعه"
          ]
        },
        {
          "q": "رتبوا هذه الدول من الخليج إلى الشرق الأقصى",
          "items": [
            "الكويت",
            "مصر",
            "الهند",
            "اليابان"
          ]
        },
        {
          "q": "رتبوا هذه الدول من الغرب إلى الشرق",
          "items": [
            "أمريكا",
            "فرنسا",
            "مصر",
            "اليابان"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا رموز الأعلام من الغرب إلى الشرق",
          "items": [
            "قيقب كندا",
            "نسر مصر",
            "أرزة لبنان",
            "شمس اليابان"
          ]
        },
        {
          "q": "رتبوا هذه الدول حسب القارة من أمريكا إلى آسيا",
          "items": [
            "كندا",
            "البرازيل",
            "المغرب",
            "اليابان"
          ]
        },
        {
          "q": "رتبوا هذه الدول صاحبة الأعلام من الغرب",
          "items": [
            "كندا",
            "فرنسا",
            "مصر",
            "اليابان"
          ]
        }
      ]
    }
  },
  {
    "id": "geo",
    "name": "جغرافيا",
    "levels": {
      "easy": [
        {
          "q": "رتبوا من الأصغر",
          "items": [
            "الكويت",
            "السعودية",
            "أفريقيا",
            "آسيا"
          ]
        },
        {
          "q": "رتبوا الاتجاهات",
          "items": [
            "شمال",
            "شرق",
            "جنوب",
            "غرب"
          ]
        },
        {
          "q": "رتبوا من الأقرب",
          "items": [
            "البحرين",
            "مصر",
            "فرنسا",
            "اليابان"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا القارات من الأصغر",
          "items": [
            "أستراليا",
            "أوروبا",
            "أفريقيا",
            "آسيا"
          ]
        },
        {
          "q": "رتبوا من الغرب",
          "items": [
            "المغرب",
            "مصر",
            "الكويت",
            "الهند"
          ]
        },
        {
          "q": "رتبوا البحار من الأصغر",
          "items": [
            "البحر الميت",
            "الخليج العربي",
            "البحر الأحمر",
            "المحيط الهادئ"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا المحيطات من الأصغر إلى الأكبر",
          "items": [
            "المتجمد الشمالي",
            "الهندي",
            "الأطلسي",
            "الهادئ"
          ]
        },
        {
          "q": "رتبوا هذه الجبال من الأقل ارتفاعا",
          "items": [
            "جبل طويق",
            "جبل الشيخ",
            "كليمنجارو",
            "إفرست"
          ]
        },
        {
          "q": "رتبوا الطريق البحري من الخليج نحو أوروبا",
          "items": [
            "مضيق هرمز",
            "باب المندب",
            "قناة السويس",
            "مضيق جبل طارق"
          ]
        }
      ]
    }
  },
  {
    "id": "history",
    "name": "تاريخ",
    "levels": {
      "easy": [
        {
          "q": "رتبوا من الأقدم",
          "items": [
            "الأهرام",
            "سقوط بغداد",
            "استقلال الكويت",
            "كأس العالم 2022"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "جد",
            "أب",
            "ابن",
            "حفيد"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "اختراع العجلة",
            "الطباعة",
            "الهاتف",
            "الإنترنت"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا الخلفاء",
          "items": [
            "أبو بكر",
            "عمر",
            "عثمان",
            "علي"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "بدر",
            "فتح مكة",
            "القادسية",
            "سقوط بغداد"
          ]
        },
        {
          "q": "رتبوا الدول",
          "items": [
            "أموية",
            "عباسية",
            "عثمانية",
            "الكويت الحديثة"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا المعارك من الأقدم",
          "items": [
            "بدر",
            "أحد",
            "الخندق",
            "حنين"
          ]
        },
        {
          "q": "رتبوا من الأقدم",
          "items": [
            "صلح الحديبية",
            "فتح مكة",
            "حجة الوداع",
            "وفاة النبي"
          ]
        },
        {
          "q": "رتبوا من الأقدم إلى الأحدث",
          "items": [
            "الأهرامات",
            "الدولة الأموية",
            "الدولة العباسية",
            "استقلال الكويت"
          ]
        }
      ]
    }
  },
  {
    "id": "science",
    "name": "علوم",
    "levels": {
      "easy": [
        {
          "q": "رتبوا من الأقرب للشمس",
          "items": [
            "عطارد",
            "الزهرة",
            "الأرض",
            "المريخ"
          ]
        },
        {
          "q": "رتبوا من الأصغر",
          "items": [
            "نملة",
            "قطة",
            "حصان",
            "فيل"
          ]
        },
        {
          "q": "رتبوا الإنسان",
          "items": [
            "رضيع",
            "طفل",
            "شاب",
            "شيخ"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا من الأقرب للشمس",
          "items": [
            "المريخ",
            "المشتري",
            "زحل",
            "أورانوس"
          ]
        },
        {
          "q": "رتبوا الزمن",
          "items": [
            "ثانية",
            "دقيقة",
            "ساعة",
            "يوم"
          ]
        },
        {
          "q": "رتبوا من الأخف",
          "items": [
            "ريشة",
            "تفاحة",
            "كتاب",
            "كرسي"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا من الأصغر",
          "items": [
            "عطارد",
            "المريخ",
            "الأرض",
            "المشتري"
          ]
        },
        {
          "q": "رتبوا العناصر",
          "items": [
            "هيدروجين",
            "هيليوم",
            "كربون",
            "أكسجين"
          ]
        },
        {
          "q": "رتبوا طبقات الأرض من الداخل",
          "items": [
            "لب داخلي",
            "لب خارجي",
            "وشاح",
            "قشرة"
          ]
        }
      ]
    }
  },
  {
    "id": "sport",
    "name": "رياضة",
    "levels": {
      "easy": [
        {
          "q": "رتبوا من المشاركة إلى الذهب",
          "items": [
            "مشاركة",
            "برونز",
            "فضة",
            "ذهب"
          ]
        },
        {
          "q": "رتبوا المباراة",
          "items": [
            "شوط أول",
            "استراحة",
            "شوط ثاني",
            "نهاية"
          ]
        },
        {
          "q": "رتبوا السباق",
          "items": [
            "انطلاق",
            "منتصف",
            "نهاية",
            "تتويج"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا كؤوس العالم",
          "items": [
            "2010",
            "2014",
            "2018",
            "2022"
          ]
        },
        {
          "q": "رتبوا الأولمبياد",
          "items": [
            "لندن 2012",
            "ريو 2016",
            "طوكيو 2020",
            "باريس 2024"
          ]
        },
        {
          "q": "رتبوا الأدوار",
          "items": [
            "دور 16",
            "ربع",
            "نصف",
            "نهائي"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا كؤوس العالم",
          "items": [
            "1994",
            "1998",
            "2002",
            "2006"
          ]
        },
        {
          "q": "رتبوا الأولمبياد",
          "items": [
            "برشلونة 1992",
            "أتلانتا 1996",
            "سيدني 2000",
            "أثينا 2004"
          ]
        },
        {
          "q": "رتبوا المسافات",
          "items": [
            "100 متر",
            "400 متر",
            "1500 متر",
            "ماراثون"
          ]
        }
      ]
    }
  },
  {
    "id": "food",
    "name": "أكلات",
    "levels": {
      "easy": [
        {
          "q": "رتبوا الوجبة",
          "items": [
            "سلطة",
            "شوربة",
            "طبق رئيسي",
            "حلوى"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "غسل",
            "تقطيع",
            "طبخ",
            "تقديم"
          ]
        },
        {
          "q": "رتبوا من الأخف",
          "items": [
            "ماء",
            "عصير",
            "شوربة",
            "مجبوس"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا إعداد الرز",
          "items": [
            "غسل",
            "نقع",
            "طبخ",
            "تقديم"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "عجين",
            "فرد",
            "حشو",
            "خبز"
          ]
        },
        {
          "q": "رتبوا الفطور",
          "items": [
            "تمر",
            "لبن",
            "بيض",
            "شاي"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا إعداد المجبوس",
          "items": [
            "غسل الرز",
            "طبخ المرق",
            "إضافة الرز",
            "التقديم"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "طحن",
            "عجن",
            "تخمير",
            "خبز"
          ]
        },
        {
          "q": "رتبوا الحلويات",
          "items": [
            "تحضير",
            "طبخ",
            "تبريد",
            "تزيين"
          ]
        }
      ]
    }
  },
  {
    "id": "animals",
    "name": "حيوانات",
    "levels": {
      "easy": [
        {
          "q": "رتبوا من الأصغر إلى الأكبر",
          "items": [
            "نملة",
            "قطة",
            "حصان",
            "فيل"
          ]
        },
        {
          "q": "رتبوا نمو الدجاجة",
          "items": [
            "بيضة",
            "كتكوت",
            "دجاجة صغيرة",
            "دجاجة كبيرة"
          ]
        },
        {
          "q": "رتبوا نمو الضفدع",
          "items": [
            "بيضة",
            "شرغوف",
            "ضفدع صغير",
            "ضفدع كبير"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا من الأبطأ",
          "items": [
            "سلحفاة",
            "قطة",
            "حصان",
            "فهد"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "بيضة",
            "يرقة",
            "شرنقة",
            "فراشة"
          ]
        },
        {
          "q": "رتبوا من الأصغر",
          "items": [
            "فأر",
            "أرنب",
            "كلب",
            "حصان"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا من الأصغر",
          "items": [
            "نحلة",
            "عصفور",
            "حمامة",
            "نعامة"
          ]
        },
        {
          "q": "رتبوا عمر السلحفاة تقريبا",
          "items": [
            "صغير",
            "شاب",
            "بالغ",
            "معمر"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "بيضة تمساح",
            "صغير",
            "يافع",
            "بالغ"
          ]
        }
      ]
    }
  },
  {
    "id": "cars",
    "name": "سيارات",
    "levels": {
      "easy": [
        {
          "q": "رتبوا الرحلة",
          "items": [
            "تشغيل",
            "خروج",
            "طريق",
            "وصول"
          ]
        },
        {
          "q": "رتبوا من الأصغر",
          "items": [
            "دراجة",
            "سيارة",
            "باص",
            "شاحنة"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "مفتاح",
            "تشغيل",
            "حركة",
            "وقوف"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا الصيانة",
          "items": [
            "فحص",
            "تغيير زيت",
            "تجربة",
            "تسليم"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "إشارة حمراء",
            "صفراء",
            "خضراء",
            "انطلاق"
          ]
        },
        {
          "q": "رتبوا السرعة",
          "items": [
            "مشي",
            "دراجة",
            "سيارة",
            "طائرة"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا تصنيع السيارة",
          "items": [
            "هيكل",
            "محرك",
            "دهان",
            "فحص"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "تصميم",
            "نموذج",
            "إنتاج",
            "بيع"
          ]
        },
        {
          "q": "رتبوا الوقود",
          "items": [
            "محطة",
            "تعبئة",
            "احتراق",
            "حركة"
          ]
        }
      ]
    }
  },
  {
    "id": "deen",
    "name": "دين",
    "levels": {
      "easy": [
        {
          "q": "رتبوا الصلوات",
          "items": [
            "فجر",
            "ظهر",
            "عصر",
            "مغرب"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "وضوء",
            "أذان",
            "صلاة",
            "سلام"
          ]
        },
        {
          "q": "رتبوا صلوات اليوم",
          "items": [
            "فجر",
            "ظهر",
            "مغرب",
            "عشاء"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا الأركان",
          "items": [
            "شهادة",
            "صلاة",
            "زكاة",
            "حج"
          ]
        },
        {
          "q": "رتبوا رمضان",
          "items": [
            "سحور",
            "صيام",
            "إفطار",
            "تراويح"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "أذان",
            "إقامة",
            "صلاة",
            "ذكر"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا الحج",
          "items": [
            "إحرام",
            "طواف",
            "سعي",
            "وداع"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "وضوء",
            "استقبال",
            "تكبير",
            "فاتحة"
          ]
        },
        {
          "q": "رتبوا الجمعة",
          "items": [
            "غسل",
            "مسجد",
            "خطبة",
            "صلاة"
          ]
        }
      ]
    }
  },
  {
    "id": "stories",
    "name": "قصص إسلامية",
    "levels": {
      "easy": [
        {
          "q": "رتبوا",
          "items": [
            "آدم",
            "نوح",
            "إبراهيم",
            "موسى"
          ]
        },
        {
          "q": "رتبوا يوسف",
          "items": [
            "رؤيا",
            "بئر",
            "سجن",
            "عزيز"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "ولادة",
            "طفولة",
            "نبوة",
            "رسالة"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا موسى",
          "items": [
            "ولادة",
            "قصر",
            "مدين",
            "رسالة"
          ]
        },
        {
          "q": "رتبوا نوح",
          "items": [
            "دعوة",
            "سفينة",
            "طوفان",
            "نجاة"
          ]
        },
        {
          "q": "رتبوا إبراهيم",
          "items": [
            "دعوة",
            "نار",
            "هجرة",
            "كعبة"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا يونس",
          "items": [
            "دعوة",
            "خروج",
            "حوت",
            "عودة"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "أصحاب الكهف",
            "نوم",
            "بعث",
            "خروج"
          ]
        },
        {
          "q": "رتبوا سليمان",
          "items": [
            "ملك",
            "هدهد",
            "بلقيس",
            "عرش"
          ]
        }
      ]
    }
  },
  {
    "id": "quran",
    "name": "قرآن كريم",
    "levels": {
      "easy": [
        {
          "q": "رتبوا السور كما في المصحف",
          "items": [
            "الفاتحة",
            "البقرة",
            "آل عمران",
            "النساء"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "آية",
            "سورة",
            "جزء",
            "مصحف"
          ]
        },
        {
          "q": "رتبوا القراءة",
          "items": [
            "استعاذة",
            "بسملة",
            "فاتحة",
            "سورة"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا",
          "items": [
            "الفاتحة",
            "يس",
            "الرحمن",
            "الإخلاص"
          ]
        },
        {
          "q": "رتبوا من الأقصر",
          "items": [
            "الكوثر",
            "الإخلاص",
            "الفاتحة",
            "البقرة"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "حفظ",
            "مراجعة",
            "تلاوة",
            "تفسير"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا السور كما في المصحف",
          "items": [
            "العلق",
            "القدر",
            "البينة",
            "الزلزلة"
          ]
        },
        {
          "q": "رتبوا أجزاء القرآن من الأخير إلى ما قبله",
          "items": [
            "جزء عم",
            "جزء تبارك",
            "جزء قد سمع",
            "جزء الذاريات"
          ]
        },
        {
          "q": "رتبوا مراحل وصول المصحف",
          "items": [
            "نزول",
            "كتابة",
            "جمع",
            "مصحف"
          ]
        }
      ]
    }
  },
  {
    "id": "home",
    "name": "البيت",
    "levels": {
      "easy": [
        {
          "q": "رتبوا الصباح",
          "items": [
            "استيقاظ",
            "غسل",
            "فطور",
            "خروج"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "غسل ملابس",
            "نشر",
            "كوي",
            "لبس"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "طبخ",
            "تقديم",
            "أكل",
            "غسل صحون"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا التنظيف",
          "items": [
            "جمع",
            "كنس",
            "مسح",
            "ترتيب"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "شراء",
            "تخزين",
            "طبخ",
            "حفظ الباقي"
          ]
        },
        {
          "q": "رتبوا النوم",
          "items": [
            "ترتيب السرير",
            "لبس النوم",
            "إطفاء النور",
            "نوم"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا",
          "items": [
            "تخطيط",
            "شراء",
            "تجهيز",
            "ضيافة"
          ]
        },
        {
          "q": "رتبوا الغسيل",
          "items": [
            "فرز",
            "غسل",
            "تجفيف",
            "كوي"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "عطل",
            "فحص",
            "إصلاح",
            "تجربة"
          ]
        }
      ]
    }
  },
  {
    "id": "jobs",
    "name": "مهن",
    "levels": {
      "easy": [
        {
          "q": "رتبوا يوم العمل",
          "items": [
            "استيقاظ",
            "ذهاب",
            "عمل",
            "عودة"
          ]
        },
        {
          "q": "رتبوا الدراسة للعمل",
          "items": [
            "مدرسة",
            "جامعة",
            "تدريب",
            "وظيفة"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "طلب",
            "مقابلة",
            "قبول",
            "مباشرة"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا الطبيب",
          "items": [
            "فحص",
            "تشخيص",
            "علاج",
            "متابعة"
          ]
        },
        {
          "q": "رتبوا المعلم",
          "items": [
            "تحضير",
            "شرح",
            "واجب",
            "اختبار"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "فكرة",
            "خطة",
            "تنفيذ",
            "نتيجة"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا المهندس",
          "items": [
            "دراسة",
            "مخطط",
            "تنفيذ",
            "تسليم"
          ]
        },
        {
          "q": "رتبوا القاضي",
          "items": [
            "دعوى",
            "سماع",
            "بينة",
            "حكم"
          ]
        },
        {
          "q": "رتبوا الطيار",
          "items": [
            "فحص",
            "إقلاع",
            "طيران",
            "هبوط"
          ]
        }
      ]
    }
  },
  {
    "id": "cartoon",
    "name": "كرتون",
    "levels": {
      "easy": [
        {
          "q": "رتبوا الحلقة",
          "items": [
            "بداية",
            "مشكلة",
            "حل",
            "نهاية"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "فكرة",
            "رسم",
            "تلوين",
            "عرض"
          ]
        },
        {
          "q": "رتبوا المشاهدة",
          "items": [
            "اختيار",
            "تشغيل",
            "مشاهدة",
            "نهاية"
          ]
        }
      ],
      "medium": [
        {
          "q": "رتبوا",
          "items": [
            "شخصية",
            "قصة",
            "حلقة",
            "موسم"
          ]
        },
        {
          "q": "رتبوا الإنتاج",
          "items": [
            "كتابة",
            "رسم",
            "صوت",
            "عرض"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "إعلان",
            "حلقة",
            "فاصل",
            "نهاية"
          ]
        }
      ],
      "hard": [
        {
          "q": "رتبوا",
          "items": [
            "سيناريو",
            "قصة مصورة",
            "تحريك",
            "مونتاج"
          ]
        },
        {
          "q": "رتبوا",
          "items": [
            "فكرة",
            "تمويل",
            "إنتاج",
            "بث"
          ]
        },
        {
          "q": "رتبوا المشاهدة",
          "items": [
            "مقدمة",
            "أحداث",
            "ذروة",
            "خاتمة"
          ]
        }
      ]
    }
  }
];
