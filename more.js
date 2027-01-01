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
    "levels": {
      "easy": {
        "prompt": "اذكروا من القائمة المقفولة: أيام الأسبوع، وأشهر السنة الميلادية، والفصول الأربعة، والاتجاهات الأربعة. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "الأحد",
          "الاثنين",
          "الثلاثاء",
          "الأربعاء",
          "الخميس",
          "الجمعة",
          "السبت",
          "يناير",
          "فبراير",
          "مارس",
          "أبريل",
          "مايو",
          "يونيو",
          "يوليو",
          "أغسطس",
          "سبتمبر",
          "أكتوبر",
          "نوفمبر",
          "ديسمبر",
          "الربيع",
          "الصيف",
          "الخريف",
          "الشتاء",
          "الشمال",
          "الجنوب",
          "الشرق",
          "الغرب",
          "اليوم",
          "الأسبوع",
          "الشهر"
        ]
      },
      "medium": {
        "prompt": "اذكروا من القائمة المقفولة: وحدات الوقت والطول والوزن المعروفة. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "ثانية",
          "دقيقة",
          "ساعة",
          "يوم",
          "أسبوع",
          "شهر",
          "سنة",
          "قرن",
          "مليمتر",
          "سنتيمتر",
          "متر",
          "كيلومتر",
          "غرام",
          "كيلوغرام",
          "طن",
          "لتر",
          "مليلتر",
          "إنش",
          "ميل",
          "عقدة",
          "هكتار",
          "فدان",
          "درجة",
          "نسبة",
          "دزينة",
          "زوج",
          "نصف",
          "ربع",
          "ثلث",
          "ضعف"
        ]
      },
      "hard": {
        "prompt": "اذكروا من القائمة المقفولة: أدوات قياس وأشكال هندسية ورموز حساب. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "مسطرة",
          "ميزان",
          "ساعة",
          "بوصلة",
          "ترمومتر",
          "بارومتر",
          "عداد",
          "كوب قياس",
          "شريط قياس",
          "مربع",
          "مستطيل",
          "مثلث",
          "دائرة",
          "مكعب",
          "كرة",
          "أسطوانة",
          "مخروط",
          "هرم",
          "معين",
          "شبه منحرف",
          "زاوية",
          "قطر",
          "نصف قطر",
          "محيط",
          "مساحة",
          "حجم",
          "جمع",
          "طرح",
          "ضرب",
          "قسمة",
          "يساوي",
          "أكبر من",
          "أصغر من",
          "كسر",
          "نسبة مئوية"
        ]
      }
    }
  },
  {
    "id": "countries",
    "name": "دول",
    "levels": {
      "easy": {
        "prompt": "اذكروا دولة من القائمة المقفولة: الدول العربية الـ22، ومعها تركيا وإيران وباكستان والهند وفرنسا وبريطانيا وأمريكا واليابان. العدد 30، وأي دولة خارج القائمة لا تحسب.",
        "answers": [
          "الجزائر",
          "البحرين",
          "جزر القمر",
          "جيبوتي",
          "مصر",
          "العراق",
          "الأردن",
          "الكويت",
          "لبنان",
          "ليبيا",
          "موريتانيا",
          "المغرب",
          "عمان",
          "فلسطين",
          "قطر",
          "السعودية",
          "الصومال",
          "السودان",
          "سوريا",
          "تونس",
          "الإمارات",
          "اليمن",
          "تركيا",
          "إيران",
          "باكستان",
          "الهند",
          "فرنسا",
          "بريطانيا",
          "أمريكا",
          "اليابان"
        ]
      },
      "medium": {
        "prompt": "اذكروا دولة من القائمة المقفولة لدول معروفة في أوروبا وآسيا وأمريكا وأفريقيا، غير قائمة السهل. العدد 35، وأي دولة خارج القائمة لا تحسب.",
        "answers": [
          "إسبانيا",
          "إيطاليا",
          "ألمانيا",
          "روسيا",
          "الصين",
          "كوريا الجنوبية",
          "ماليزيا",
          "إندونيسيا",
          "تايلاند",
          "فيتنام",
          "أستراليا",
          "كندا",
          "البرازيل",
          "الأرجنتين",
          "المكسيك",
          "جنوب أفريقيا",
          "نيجيريا",
          "كينيا",
          "إثيوبيا",
          "اليونان",
          "هولندا",
          "بلجيكا",
          "سويسرا",
          "السويد",
          "النرويج",
          "بولندا",
          "أوكرانيا",
          "البرتغال",
          "النمسا",
          "المجر",
          "رومانيا",
          "سنغافورة",
          "الفلبين",
          "نيوزيلندا",
          "تشيلي"
        ]
      },
      "hard": {
        "prompt": "اذكروا دولة من القائمة المقفولة لدول أقل تداولا في الكلام اليومي، وكلها دول حقيقية. العدد 35، وأي دولة خارج القائمة لا تحسب.",
        "answers": [
          "كازاخستان",
          "أوزبكستان",
          "أذربيجان",
          "أرمينيا",
          "جورجيا",
          "منغوليا",
          "نيبال",
          "سريلانكا",
          "المالديف",
          "بنغلاديش",
          "ميانمار",
          "كمبوديا",
          "بروناي",
          "كوبا",
          "جامايكا",
          "بيرو",
          "كولومبيا",
          "فنزويلا",
          "الأوروغواي",
          "باراغواي",
          "بوليفيا",
          "الإكوادور",
          "بنما",
          "كوستاريكا",
          "غانا",
          "السنغال",
          "ساحل العاج",
          "الكاميرون",
          "تنزانيا",
          "أوغندا",
          "قبرص",
          "مالطا",
          "أيسلندا",
          "كرواتيا",
          "صربيا"
        ]
      }
    }
  },
  {
    "id": "flags",
    "name": "أعلام",
    "levels": {
      "easy": {
        "prompt": "اذكروا من القائمة المقفولة: ألوان ورموز تظهر كثيرا في الأعلام. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "أحمر",
          "أبيض",
          "أخضر",
          "أسود",
          "أزرق",
          "أصفر",
          "برتقالي",
          "بني",
          "نجمة",
          "هلال",
          "شمس",
          "صليب",
          "دائرة",
          "مثلث",
          "خط",
          "مربع",
          "سيف",
          "نخلة",
          "نسر",
          "أسد",
          "تاج",
          "درع",
          "رمح",
          "سهم",
          "ورقة",
          "شجرة",
          "طائر",
          "حصان",
          "مرساة",
          "عجلة"
        ]
      },
      "medium": {
        "prompt": "اذكروا دولة من القائمة المقفولة، والجواب يكون اسم الدولة صاحبة العلم المعروف. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "الكويت",
          "السعودية",
          "قطر",
          "الإمارات",
          "البحرين",
          "عمان",
          "مصر",
          "الأردن",
          "العراق",
          "سوريا",
          "لبنان",
          "فلسطين",
          "المغرب",
          "الجزائر",
          "تونس",
          "ليبيا",
          "تركيا",
          "إيران",
          "فرنسا",
          "إيطاليا",
          "ألمانيا",
          "إسبانيا",
          "بريطانيا",
          "أمريكا",
          "كندا",
          "اليابان",
          "الصين",
          "الهند",
          "البرازيل",
          "أستراليا"
        ]
      },
      "hard": {
        "prompt": "اذكروا رمزا أو وصفا من القائمة المقفولة لأعلام معروفة. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "قيقب كندا",
          "دائرة اليابان",
          "أرزة لبنان",
          "نجمة المغرب",
          "هلال تركيا",
          "نسر مصر",
          "سيف السعودية",
          "شبه منحرف الكويت",
          "حد متعرج البحرين",
          "لون عنابي قطر",
          "خطوط الإمارات",
          "خنجر عمان",
          "نجوم أمريكا",
          "صليب سويسرا",
          "مثلثا نيبال",
          "تنين ويلز",
          "نسر ألبانيا",
          "شمس الأرجنتين",
          "هلال ونجمة",
          "ألوان أفقية",
          "ألوان عمودية",
          "علم مربع",
          "علم غير مستطيل",
          "نجمة خضراء",
          "دائرة حمراء",
          "أرزة خضراء",
          "سيفان ونخلة",
          "مثلث أحمر",
          "نجمة واحدة",
          "نسر وعلم",
          "ورقة حمراء",
          "شمس صفراء",
          "أسد متوج",
          "مرساة بيضاء",
          "حصان أسود"
        ]
      }
    }
  },
  {
    "id": "geo",
    "name": "جغرافيا",
    "levels": {
      "easy": {
        "prompt": "اذكروا من القائمة المقفولة: تضاريس وأماكن طبيعية معروفة. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "بحر",
          "نهر",
          "جبل",
          "وادي",
          "صحراء",
          "جزيرة",
          "غابة",
          "سهل",
          "بحيرة",
          "شاطئ",
          "تل",
          "هضبة",
          "واحة",
          "كهف",
          "شلال",
          "بركان",
          "خليج",
          "مضيق",
          "قارة",
          "محيط",
          "رمل",
          "صخر",
          "ثلج",
          "مطر",
          "سحاب",
          "ريح",
          "ينبوع",
          "مستنقع",
          "مرج",
          "كثيب"
        ]
      },
      "medium": {
        "prompt": "اذكروا من القائمة المقفولة: بحار ومحيطات وأنهار ومضائق معروفة. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "البحر الأحمر",
          "البحر المتوسط",
          "الخليج العربي",
          "بحر العرب",
          "البحر الميت",
          "البحر الأسود",
          "بحر قزوين",
          "المحيط الهادئ",
          "المحيط الأطلسي",
          "المحيط الهندي",
          "المحيط المتجمد الشمالي",
          "نهر النيل",
          "نهر دجلة",
          "نهر الفرات",
          "نهر الأردن",
          "نهر الأمازون",
          "نهر المسيسيبي",
          "نهر الدانوب",
          "مضيق هرمز",
          "باب المندب",
          "مضيق جبل طارق",
          "قناة السويس",
          "مضيق البوسفور",
          "خليج عمان",
          "خليج العقبة",
          "بحر الشمال",
          "بحر البلطيق",
          "نهر السين",
          "نهر التايمز",
          "نهر الراين",
          "بحيرة طبريا",
          "البحر الكاريبي",
          "مضيق ملقا",
          "نهر الغانج",
          "نهر اليانغتسي"
        ]
      },
      "hard": {
        "prompt": "اذكروا من القائمة المقفولة: جبال وصحارى وخطوط ومواقع جغرافية تحتاج تفكيرا. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "إفرست",
          "كليمنجارو",
          "جبل الشيخ",
          "جبل طويق",
          "جبال الألب",
          "جبال الهيمالايا",
          "جبال أطلس",
          "جبال طوروس",
          "الصحراء الكبرى",
          "الربع الخالي",
          "صحراء النفود",
          "صحراء الدهناء",
          "صحراء جوبي",
          "صحراء كلهاري",
          "خط الاستواء",
          "مدار السرطان",
          "مدار الجدي",
          "القطب الشمالي",
          "القطب الجنوبي",
          "خط غرينتش",
          "خندق ماريانا",
          "بحيرة بايكال",
          "شلالات نياغرا",
          "رأس الرجاء الصالح",
          "شبه الجزيرة العربية",
          "شبه جزيرة سيناء",
          "دلتا النيل",
          "هضبة نجد",
          "وادي الرمة",
          "بحر العرب",
          "خليج عدن",
          "مضيق البوسفور",
          "جزر القمر",
          "بحيرة تشاد",
          "نهر السند"
        ]
      }
    }
  },
  {
    "id": "history",
    "name": "تاريخ",
    "levels": {
      "easy": {
        "prompt": "اذكروا من القائمة المقفولة: أسماء وأماكن وأشياء تاريخية معروفة للعائلة. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "الأهرام",
          "أبو الهول",
          "القدس",
          "مكة",
          "المدينة",
          "بغداد",
          "دمشق",
          "القاهرة",
          "الكويت",
          "البوم",
          "الغوص",
          "اللؤلؤ",
          "النوخذة",
          "السور",
          "البوابة",
          "القصر",
          "الملك",
          "الأمير",
          "القبيلة",
          "السوق القديم",
          "الرسالة",
          "الخلافة",
          "الصحابة",
          "الهجرة",
          "الحج",
          "المسجد",
          "المنبر",
          "الراية",
          "القافلة",
          "البئر"
        ]
      },
      "medium": {
        "prompt": "اذكروا من القائمة المقفولة: خلفاء ودول ومدن وأحداث تاريخية معروفة. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "أبو بكر",
          "عمر",
          "عثمان",
          "علي",
          "معاوية",
          "الدولة الأموية",
          "الدولة العباسية",
          "الدولة العثمانية",
          "الأندلس",
          "بغداد",
          "دمشق",
          "قرطبة",
          "غرناطة",
          "القدس",
          "حطين",
          "صلاح الدين",
          "فتح مكة",
          "بدر",
          "أحد",
          "الخندق",
          "القادسية",
          "سور الكويت",
          "بوابة السور",
          "المدرسة المباركية",
          "ديوانية",
          "الفريج",
          "البيت القديم",
          "السوق",
          "الميناء",
          "السفينة",
          "الحرب العالمية الأولى",
          "الحرب العالمية الثانية",
          "عصبة الأمم",
          "الأمم المتحدة",
          "الثورة الصناعية"
        ]
      },
      "hard": {
        "prompt": "اذكروا من القائمة المقفولة: أسماء وأحداث تاريخية تحتاج تفكيرا، من غير سنوات. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "هارون الرشيد",
          "أبو جعفر المنصور",
          "عبد الرحمن الداخل",
          "طارق بن زياد",
          "موسى بن نصير",
          "خالد بن الوليد",
          "عمرو بن العاص",
          "سعد بن أبي وقاص",
          "معركة اليرموك",
          "معركة القادسية",
          "معركة حطين",
          "معركة عين جالوت",
          "صلح الحديبية",
          "حجة الوداع",
          "بيعة العقبة",
          "غزوة تبوك",
          "بيت الحكمة",
          "الأزهر",
          "جامع قرطبة",
          "قصر الحمراء",
          "طريق الحرير",
          "الأندلس",
          "صقلية",
          "القسطنطينية",
          "جنكيز خان",
          "تيمورلنك",
          "المغول",
          "الصليبيون",
          "سقوط غرناطة",
          "ديوان الإنشاء",
          "النوخذة",
          "الطواش",
          "السالفة",
          "القطيع",
          "الفداوي"
        ]
      }
    }
  },
  {
    "id": "science",
    "name": "علوم",
    "levels": {
      "easy": {
        "prompt": "اذكروا من القائمة المقفولة: أشياء علمية يعرفها أغلب الناس. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "الأرض",
          "الشمس",
          "القمر",
          "الماء",
          "الهواء",
          "النار",
          "المطر",
          "السحاب",
          "الثلج",
          "الريح",
          "النبات",
          "الحيوان",
          "الإنسان",
          "القلب",
          "الرئة",
          "العين",
          "الأذن",
          "اليد",
          "الدم",
          "العظم",
          "الأكسجين",
          "الضوء",
          "الصوت",
          "الحرارة",
          "الظل",
          "الكهرباء",
          "المغناطيس",
          "الليل",
          "النهار",
          "الفصل"
        ]
      },
      "medium": {
        "prompt": "اذكروا من القائمة المقفولة: كواكب وأجسام وحالات وعمليات علمية معروفة. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "عطارد",
          "الزهرة",
          "الأرض",
          "المريخ",
          "المشتري",
          "زحل",
          "أورانوس",
          "نبتون",
          "الشمس",
          "القمر",
          "نجم",
          "مجرة",
          "مذنب",
          "نيزك",
          "جاذبية",
          "تبخر",
          "تكثف",
          "تجمد",
          "انصهار",
          "غليان",
          "صلب",
          "سائل",
          "غاز",
          "خلية",
          "بذرة",
          "جذر",
          "ساق",
          "ورقة",
          "زهرة",
          "ثمرة",
          "ثاني أكسيد الكربون",
          "نيتروجين",
          "هيدروجين",
          "مقياس الحرارة",
          "دورة الماء"
        ]
      },
      "hard": {
        "prompt": "اذكروا من القائمة المقفولة: عناصر وطبقات وأعضاء ومفاهيم علمية تحتاج تفكيرا. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "ذهب",
          "فضة",
          "حديد",
          "نحاس",
          "ألمنيوم",
          "أكسجين",
          "هيدروجين",
          "كربون",
          "نيتروجين",
          "كالسيوم",
          "ذرة",
          "نواة",
          "إلكترون",
          "خلية",
          "نسيج",
          "عضو",
          "هيكل عظمي",
          "جهاز هضمي",
          "جهاز تنفسي",
          "جهاز عصبي",
          "قشرة الأرض",
          "وشاح",
          "لب خارجي",
          "لب داخلي",
          "طبقة الأوزون",
          "غلاف جوي",
          "غلاف مائي",
          "محلول",
          "حمض",
          "قاعدة",
          "كثافة",
          "سرعة",
          "قوة",
          "طاقة",
          "احتكاك"
        ]
      }
    }
  },
  {
    "id": "sport",
    "name": "رياضة",
    "levels": {
      "easy": {
        "prompt": "اذكروا من القائمة المقفولة: رياضات وأشياء في الملعب يعرفها أغلب الناس. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "كرة القدم",
          "كرة السلة",
          "كرة الطائرة",
          "التنس",
          "السباحة",
          "الجري",
          "الملاكمة",
          "ركوب الخيل",
          "ركوب الدراجة",
          "الرماية",
          "الملعب",
          "المرمى",
          "الكرة",
          "الحكم",
          "اللاعب",
          "الحارس",
          "الشوط",
          "الهدف",
          "الشبكة",
          "المضرب",
          "الحذاء",
          "القميص",
          "الفريق",
          "المدرب",
          "الجمهور",
          "الكأس",
          "الميدالية",
          "الصافرة",
          "البطاقة",
          "التسلل"
        ]
      },
      "medium": {
        "prompt": "اذكروا من القائمة المقفولة: بطولات ومراكز وقوانين رياضية معروفة. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "كأس العالم",
          "دوري أبطال أوروبا",
          "الأولمبياد",
          "كأس آسيا",
          "كأس الخليج",
          "الدوري",
          "الكأس",
          "السوبر",
          "حارس",
          "مدافع",
          "وسط",
          "مهاجم",
          "قائد",
          "حكم راية",
          "حكم ساحة",
          "ركلة جزاء",
          "ركلة حرة",
          "ركلة ركنية",
          "تسلل",
          "بطاقة صفراء",
          "بطاقة حمراء",
          "وقت بدل ضائع",
          "شوط إضافي",
          "ركلات ترجيح",
          "تبديل",
          "مرمى",
          "عارضة",
          "قائم",
          "شبكة",
          "منطقة جزاء",
          "دائرة المنتصف",
          "خط التماس",
          "نقطة الجزاء",
          "صافرة البداية",
          "ركلة تماس"
        ]
      },
      "hard": {
        "prompt": "اذكروا من القائمة المقفولة: رياضات ومصطلحات وبطولات تحتاج تفكيرا. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "كرة اليد",
          "الهوكي",
          "الغولف",
          "الاسكواش",
          "تنس الطاولة",
          "الريشة الطائرة",
          "الجمباز",
          "رفع الأثقال",
          "الجودو",
          "الكاراتيه",
          "التايكوندو",
          "المبارزة",
          "الرماية",
          "التجديف",
          "الشراع",
          "الفروسية",
          "ماراثون",
          "وثب طويل",
          "وثب عالي",
          "رمي الرمح",
          "رمي القرص",
          "دفع الجلة",
          "سباق تتابع",
          "ديكاتلون",
          "خماسي حديث",
          "كأس العالم 2022",
          "أولمبياد باريس",
          "دوري الأبطال",
          "حكم الفيديو",
          "تقنية خط المرمى",
          "وقت مستقطع",
          "منطقة الثلاثة",
          "ضربة ساحقة",
          "إرسال",
          "شوط فاصل"
        ]
      }
    }
  },
  {
    "id": "food",
    "name": "أكلات",
    "levels": {
      "easy": {
        "prompt": "اذكروا من القائمة المقفولة: أكلات ومشروبات وفواكه معروفة. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "مجبوس",
          "خبز",
          "رز",
          "دجاج",
          "لحم",
          "سمك",
          "بيض",
          "حليب",
          "جبن",
          "لبن",
          "تمر",
          "موز",
          "تفاح",
          "برتقال",
          "عنب",
          "بطيخ",
          "طماطم",
          "خيار",
          "بصل",
          "بطاطس",
          "شاي",
          "قهوة",
          "ماء",
          "عصير",
          "شوربة",
          "سلطة",
          "حلوى",
          "عسل",
          "زيت",
          "ملح"
        ]
      },
      "medium": {
        "prompt": "اذكروا من القائمة المقفولة: أكلات خليجية وعربية معروفة. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "مجبوس دجاج",
          "مجبوس لحم",
          "مجبوس سمك",
          "مجبوس ربيان",
          "هريس",
          "جريش",
          "مموش",
          "مضروبة",
          "ثريد",
          "مرقوق",
          "لقيمات",
          "درابيل",
          "عصيدة",
          "بلاليط",
          "قرص عقيلي",
          "مطبق",
          "سمبوسة",
          "كبة",
          "مقلوبة",
          "منسف",
          "كبسة",
          "مندي",
          "برياني",
          "فتوش",
          "تبولة",
          "حمص",
          "فول",
          "فلافل",
          "شاورما",
          "مسخن",
          "كنافة",
          "بقلاوة",
          "قطايف",
          "مهلبية",
          "أم علي"
        ]
      },
      "hard": {
        "prompt": "اذكروا من القائمة المقفولة: أكلات ومكونات تحتاج تفكيرا أو معرفة بالمطبخ. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "مطبق زبيدي",
          "مجبوس هامور",
          "صيد",
          "قبوط",
          "ساقو",
          "خبيص",
          "رهش",
          "مرقوق لحم",
          "ثريد دجاج",
          "مموش ربيان",
          "عيش مشخول",
          "دقوس",
          "مهياوة",
          "طرشي",
          "جار",
          "جبنة حلوم",
          "لبنة",
          "سماق",
          "زعتر",
          "هيل",
          "زعفران",
          "قرفة",
          "كمون",
          "كركم",
          "فلفل أسود",
          "ليمون أسود",
          "ماء ورد",
          "طحينة",
          "دبس",
          "قطين",
          "مشمش مجفف",
          "زبيب",
          "دارسين",
          "يانسون",
          "محلب"
        ]
      }
    }
  },
  {
    "id": "animals",
    "name": "حيوانات",
    "levels": {
      "easy": {
        "prompt": "اذكروا حيوانا من القائمة المقفولة للحيوانات المشهورة والأليفة. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "قط",
          "كلب",
          "بقرة",
          "خروف",
          "ماعز",
          "حصان",
          "حمار",
          "جمل",
          "دجاجة",
          "ديك",
          "بطة",
          "حمامة",
          "عصفور",
          "أرنب",
          "فأر",
          "أسد",
          "نمر",
          "فيل",
          "زرافة",
          "قرد",
          "دب",
          "ذئب",
          "ثعلب",
          "غزال",
          "حوت",
          "دولفين",
          "سمكة",
          "سلحفاة",
          "ضفدع",
          "ثعبان"
        ]
      },
      "medium": {
        "prompt": "اذكروا حيوانا من القائمة المقفولة لحيوانات معروفة تحتاج تفكيرا أكثر من السهل. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "فهد",
          "نمر عربي",
          "ضبع",
          "وشق",
          "ظبي",
          "مها",
          "وعل",
          "أرنب بري",
          "قنفذ",
          "خفاش",
          "بومة",
          "صقر",
          "نسر",
          "غراب",
          "هدهد",
          "ببغاء",
          "بطريق",
          "نعامة",
          "تمساح",
          "حرباء",
          "سحلية",
          "أخطبوط",
          "حبار",
          "قرش",
          "كنعد",
          "هامور",
          "روبيان",
          "سلطعون",
          "نجم البحر",
          "قنديل البحر",
          "فرس النهر",
          "وحيد القرن",
          "كنغر",
          "كوالا",
          "باندا"
        ]
      },
      "hard": {
        "prompt": "اذكروا حيوانا من القائمة المقفولة لحيوانات أقل تداولا، وكلها حيوانات حقيقية. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "جربوع",
          "يربوع",
          "فنك",
          "وشق صحراوي",
          "ضبان",
          "ورل",
          "حية",
          "عقرب",
          "جرادة",
          "نمل أبيض",
          "خلد الماء",
          "آكل النمل",
          "كسلان",
          "تابير",
          "لاما",
          "ألبكة",
          "ثور أمريكي",
          "موظ",
          "رنة",
          "فقمة",
          "فظ",
          "حوت قاتل",
          "قرش مطرقة",
          "سمكة المهرج",
          "فرس البحر",
          "قنفذ البحر",
          "خيار البحر",
          "أخطبوط أزرق",
          "طنان",
          "بجع",
          "لقلق",
          "نورس",
          "سمان",
          "حجل",
          "يمام"
        ]
      }
    }
  },
  {
    "id": "cars",
    "name": "سيارات",
    "levels": {
      "easy": {
        "prompt": "اذكروا من القائمة المقفولة: أجزاء السيارة وأشياء الطريق المعروفة. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "مقود",
          "فرامل",
          "إطار",
          "عجلة",
          "مقعد",
          "حزام",
          "باب",
          "زجاج",
          "مرآة",
          "مصباح",
          "محرك",
          "بنزين",
          "مفتاح",
          "دواسة",
          "بوق",
          "مساحات",
          "صندوق",
          "سقف",
          "صدام",
          "لوحة",
          "طريق",
          "إشارة",
          "رصيف",
          "جسر",
          "نفق",
          "موقف",
          "محطة",
          "سرعة",
          "وقوف",
          "شاحنة"
        ]
      },
      "medium": {
        "prompt": "اذكروا من القائمة المقفولة: ماركات سيارات وأجزاء معروفة. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "تويوتا",
          "نيسان",
          "هوندا",
          "لكزس",
          "مرسيدس",
          "بي إم دبليو",
          "أودي",
          "فولكس واجن",
          "فورد",
          "شيفروليه",
          "كيا",
          "هيونداي",
          "مازدا",
          "ميتسوبيشي",
          "سوزوكي",
          "جيب",
          "لاند روفر",
          "بورشه",
          "فولفو",
          "بيجو",
          "رديتر",
          "بطارية",
          "فلتر",
          "زيت",
          "قير",
          "كمبروسر",
          "سلف",
          "دينمو",
          "شكمان",
          "مساعدات",
          "طبلون",
          "مكيف السيارة",
          "حساس",
          "وسادة هوائية",
          "كاميرا خلفية"
        ]
      },
      "hard": {
        "prompt": "اذكروا من القائمة المقفولة: ماركات وأجزاء ومصطلحات سيارات تحتاج تفكيرا. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "فيراري",
          "لامبورغيني",
          "مازيراتي",
          "بنتلي",
          "رولز رويس",
          "جاكوار",
          "ألفا روميو",
          "سوبارو",
          "إنفينيتي",
          "كاديلاك",
          "دودج",
          "كرايسلر",
          "سكودا",
          "سيات",
          "أوبل",
          "ميني",
          "تسلا",
          "بي واي دي",
          "شانجان",
          "جيلي",
          "ناقل حركة",
          "عمود مرفقي",
          "بواجي",
          "كويل",
          "ثروتل",
          "تيربو",
          "دفرنس",
          "عمود كردان",
          "طرمبة ماء",
          "طرمبة بنزين",
          "حساس أكسجين",
          "كمبيوتر السيارة",
          "نظام مانع انزلاق",
          "فرامل مانعة للانغلاق",
          "دفع رباعي"
        ]
      }
    }
  },
  {
    "id": "deen",
    "name": "دين",
    "levels": {
      "easy": {
        "prompt": "اذكروا من القائمة المقفولة: أركان وعبادات وأماكن دينية يعرفها أغلب الناس. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "الشهادتان",
          "الصلاة",
          "الزكاة",
          "الصوم",
          "الحج",
          "الفجر",
          "الظهر",
          "العصر",
          "المغرب",
          "العشاء",
          "الجمعة",
          "رمضان",
          "القرآن",
          "الكعبة",
          "مكة",
          "المدينة",
          "المسجد",
          "الوضوء",
          "الأذان",
          "الإقامة",
          "الركوع",
          "السجود",
          "القبلة",
          "الإمام",
          "المصحف",
          "الدعاء",
          "الصدقة",
          "العيد",
          "الصيام",
          "الإفطار"
        ]
      },
      "medium": {
        "prompt": "اذكروا من القائمة المقفولة: عبادات وأشهر وأركان وأعمال معروفة. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "محرم",
          "صفر",
          "ربيع الأول",
          "ربيع الآخر",
          "جمادى الأولى",
          "جمادى الآخرة",
          "رجب",
          "شعبان",
          "رمضان",
          "شوال",
          "ذو القعدة",
          "ذو الحجة",
          "أركان الإيمان",
          "الإيمان بالله",
          "الملائكة",
          "الكتب",
          "الرسل",
          "اليوم الآخر",
          "القدر",
          "التيمم",
          "الغسل",
          "التراويح",
          "الوتر",
          "صلاة العيد",
          "صلاة الجنازة",
          "زكاة الفطر",
          "العمرة",
          "الطواف",
          "السعي",
          "عرفة",
          "منى",
          "مزدلفة",
          "الإحرام",
          "التلبية",
          "يوم عرفة"
        ]
      },
      "hard": {
        "prompt": "اذكروا من القائمة المقفولة: أسماء وكتب وغزوات ومفاهيم دينية تحتاج تفكيرا. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "التوراة",
          "الإنجيل",
          "الزبور",
          "صحف إبراهيم",
          "جبريل",
          "ميكائيل",
          "إسرافيل",
          "ملك الموت",
          "ليلة القدر",
          "بدر",
          "أحد",
          "الخندق",
          "حنين",
          "تبوك",
          "فتح مكة",
          "بيعة الرضوان",
          "صلح الحديبية",
          "الهجرة",
          "المؤاخاة",
          "أهل الصفة",
          "العشرة المبشرون",
          "أبو بكر",
          "عمر",
          "عثمان",
          "علي",
          "طلحة",
          "الزبير",
          "سعد بن أبي وقاص",
          "سعيد بن زيد",
          "عبد الرحمن بن عوف",
          "أبو عبيدة",
          "حمزة",
          "العباس",
          "خديجة",
          "عائشة"
        ]
      }
    }
  },
  {
    "id": "stories",
    "name": "قصص إسلامية",
    "levels": {
      "easy": {
        "prompt": "اذكروا اسما من القائمة المقفولة لقصص الأنبياء المعروفة. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "آدم",
          "حواء",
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
          "مريم",
          "هاجر",
          "الحوت",
          "السفينة",
          "البئر",
          "النار",
          "العصا",
          "الناقة",
          "الهدهد",
          "الكهف",
          "الطوفان",
          "الجبل",
          "البحر",
          "القصر",
          "الرؤيا"
        ]
      },
      "medium": {
        "prompt": "اذكروا اسما من القائمة المقفولة لقصص قرآنية معروفة. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "هود",
          "صالح",
          "شعيب",
          "لوط",
          "زكريا",
          "يحيى",
          "إلياس",
          "اليسع",
          "ذو الكفل",
          "إدريس",
          "عاد",
          "ثمود",
          "مدين",
          "فرعون",
          "قارون",
          "هامان",
          "السامري",
          "بلقيس",
          "آصف",
          "طالوت",
          "جالوت",
          "أصحاب الكهف",
          "أصحاب الفيل",
          "أصحاب الأخدود",
          "أصحاب الجنة",
          "ذو القرنين",
          "يأجوج",
          "مأجوج",
          "لقمان",
          "عزير",
          "الخضر",
          "بقرة بني إسرائيل",
          "ناقة صالح",
          "سفينة نوح",
          "حوت يونس"
        ]
      },
      "hard": {
        "prompt": "اذكروا اسما من القائمة المقفولة لتفاصيل قصص تحتاج تفكيرا. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "قابيل",
          "هابيل",
          "آزر",
          "نمرود",
          "امرأة العزيز",
          "إخوة يوسف",
          "بنيامين",
          "يعقوب في مصر",
          "قميص يوسف",
          "جب يوسف",
          "سجن يوسف",
          "رؤيا الملك",
          "سنابل",
          "بقرات",
          "مدين شعيب",
          "العصا والحية",
          "اليد البيضاء",
          "فلق البحر",
          "المن والسلوى",
          "العجل",
          "التابوت",
          "جالوت وداود",
          "مقلاع",
          "ملكة سبأ",
          "عرش بلقيس",
          "هدهد سليمان",
          "وادي النمل",
          "الريح المسخرة",
          "أصحاب الكهف والرقيم",
          "كلب أهل الكهف",
          "ذو القرنين والسد",
          "يأجوج ومأجوج",
          "صاحب الجنتين",
          "أصحاب السبت",
          "قارون وكنوزه"
        ]
      }
    }
  },
  {
    "id": "quran",
    "name": "قرآن كريم",
    "levels": {
      "easy": {
        "prompt": "اذكروا سورة من القائمة المقفولة للسور القصيرة والمشهورة. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "الفاتحة",
          "الناس",
          "الفلق",
          "الإخلاص",
          "المسد",
          "النصر",
          "الكافرون",
          "الكوثر",
          "الماعون",
          "قريش",
          "الفيل",
          "الهمزة",
          "العصر",
          "التكاثر",
          "القارعة",
          "العاديات",
          "الزلزلة",
          "البينة",
          "القدر",
          "العلق",
          "التين",
          "الشرح",
          "الضحى",
          "الليل",
          "الشمس",
          "البلد",
          "الفجر",
          "الغاشية",
          "الأعلى",
          "الطارق"
        ]
      },
      "medium": {
        "prompt": "اذكروا سورة من القائمة المقفولة لسور معروفة، غير قائمة السهل. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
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
          "الروم",
          "لقمان",
          "السجدة",
          "الأحزاب",
          "سبأ",
          "فاطر",
          "يس"
        ]
      },
      "hard": {
        "prompt": "اذكروا سورة من القائمة المقفولة لسور تحتاج تفكيرا أكثر، وكلها سور حقيقية. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "الصافات",
          "ص",
          "الزمر",
          "غافر",
          "فصلت",
          "الشورى",
          "الزخرف",
          "الدخان",
          "الجاثية",
          "الأحقاف",
          "محمد",
          "الفتح",
          "الحجرات",
          "ق",
          "الذاريات",
          "الطور",
          "النجم",
          "القمر",
          "الرحمن",
          "الواقعة",
          "الحديد",
          "المجادلة",
          "الحشر",
          "الممتحنة",
          "الصف",
          "الجمعة",
          "المنافقون",
          "التغابن",
          "الطلاق",
          "التحريم",
          "الملك",
          "القلم",
          "الحاقة",
          "المعارج",
          "نوح"
        ]
      }
    }
  },
  {
    "id": "home",
    "name": "البيت",
    "levels": {
      "easy": {
        "prompt": "اذكروا شيئا من القائمة المقفولة لأشياء البيت المعروفة. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "باب",
          "شباك",
          "سرير",
          "كرسي",
          "طاولة",
          "ثلاجة",
          "مطبخ",
          "حمام",
          "غرفة",
          "صالة",
          "سجادة",
          "ستارة",
          "مصباح",
          "مكيف",
          "تلفاز",
          "صحن",
          "كوب",
          "ملعقة",
          "شوكة",
          "سكين",
          "قدر",
          "مقلاة",
          "وسادة",
          "بطانية",
          "منشفة",
          "صابون",
          "مرآة",
          "خزانة",
          "مفتاح",
          "جرس"
        ]
      },
      "medium": {
        "prompt": "اذكروا شيئا من القائمة المقفولة لأجهزة وأدوات بيت معروفة. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "غسالة",
          "نشافة",
          "مكواة",
          "ميكروويف",
          "فرن",
          "مكنسة",
          "خلاط",
          "غلاية",
          "محمصة",
          "سخان",
          "مروحة",
          "دفاية",
          "رسيفر",
          "راوتر",
          "شاحن",
          "لمبة",
          "فيش",
          "مفتاح كهرباء",
          "طفاية",
          "سلم",
          "ممسحة",
          "دلو",
          "إسفنجة",
          "منظف",
          "كيس زبالة",
          "سلة",
          "علاقة ملابس",
          "مشبك",
          "حبل غسيل",
          "منشر",
          "صينية",
          "مغرفة",
          "مصفاة",
          "لوح تقطيع",
          "فتاحة"
        ]
      },
      "hard": {
        "prompt": "اذكروا شيئا من القائمة المقفولة لأدوات وقطع بيت تحتاج تفكيرا. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "مفصلة",
          "عين سحرية",
          "شفاط",
          "قدر ضغط",
          "مبشرة",
          "هاون",
          "نشابة",
          "قمع",
          "مغرفة مشبكة",
          "ملقط",
          "ميزان مطبخ",
          "مقياس حرارة",
          "جرس باب",
          "كاميرا",
          "قفل",
          "سلسلة باب",
          "عتبة",
          "درابزين",
          "مزلاج",
          "مقبض",
          "حنفية",
          "محبس",
          "سيفون",
          "دش",
          "سخان ماء",
          "فلتر ماء",
          "خزان",
          "مضخة",
          "عداد كهرباء",
          "قاطع كهرباء",
          "وصلة",
          "مشترك",
          "لمبة موفرة",
          "كشاف",
          "بطارية"
        ]
      }
    }
  },
  {
    "id": "jobs",
    "name": "مهن",
    "levels": {
      "easy": {
        "prompt": "اذكروا مهنة من القائمة المقفولة للمهن المعروفة. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "طبيب",
          "معلم",
          "طباخ",
          "سائق",
          "مزارع",
          "حلاق",
          "شرطي",
          "جندي",
          "تاجر",
          "بائع",
          "عامل",
          "مهندس",
          "ممرض",
          "صيدلي",
          "خباز",
          "نجار",
          "حداد",
          "خياط",
          "صياد",
          "راعي",
          "بحار",
          "طيار",
          "موظف",
          "مدير",
          "حارس",
          "منظف",
          "سباك",
          "كهربائي",
          "بناء",
          "رسام"
        ]
      },
      "medium": {
        "prompt": "اذكروا مهنة من القائمة المقفولة لمهن معروفة تحتاج تفكيرا أكثر. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "محامي",
          "قاضي",
          "إطفائي",
          "ميكانيكي",
          "صحفي",
          "مصور",
          "مذيع",
          "مترجم",
          "محاسب",
          "مساعد صيدلي",
          "طبيب أسنان",
          "طبيب عيون",
          "جراح",
          "مضيف طيران",
          "مرشد سياحي",
          "مدرب",
          "حكم",
          "لاعب",
          "مغني",
          "ممثل",
          "كاتب",
          "شاعر",
          "معلم قرآن",
          "مؤذن",
          "إمام",
          "دبلوماسي",
          "ضابط",
          "محقق",
          "حارس أمن",
          "منقذ",
          "غواص",
          "بحار سفينة",
          "راعي غنم",
          "نحال",
          "صائغ"
        ]
      },
      "hard": {
        "prompt": "اذكروا مهنة من القائمة المقفولة لمهن تحتاج تفكيرا أو اسما أدق. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "مهندس معماري",
          "مهندس مدني",
          "مهندس كهرباء",
          "مهندس برمجيات",
          "مراقب جوي",
          "جيولوجي",
          "مرمم آثار",
          "كاتب عدل",
          "موثق",
          "محلل مالي",
          "مدقق حسابات",
          "أخصائي تغذية",
          "أخصائي علاج طبيعي",
          "طبيب تخدير",
          "طبيب أشعة",
          "فني مختبر",
          "فني أشعة",
          "مساح",
          "رسام مخططات",
          "مصمم داخلي",
          "أمين مكتبة",
          "أمين متحف",
          "مرشد متحف",
          "مترجم فوري",
          "محرر",
          "مدقق لغوي",
          "مخرج",
          "منتج",
          "ملحن",
          "عازف",
          "خطاط",
          "نقاش",
          "خراط",
          "سمكري",
          "حداد مسلح"
        ]
      }
    }
  },
  {
    "id": "cartoon",
    "name": "كرتون",
    "levels": {
      "easy": {
        "prompt": "اذكروا اسما من القائمة المقفولة لشخصيات كرتون مشهورة. العدد 30، وما خارج القائمة لا يحسب.",
        "answers": [
          "توم",
          "جيري",
          "ميكي",
          "ميني",
          "بطوط",
          "بندق",
          "سبونج بوب",
          "بسيط",
          "شفيق",
          "سيد سلطع",
          "سمبا",
          "موفاسا",
          "كونان",
          "كابتن ماجد",
          "عدنان",
          "بسام",
          "هايدي",
          "ريمي",
          "سندباد",
          "علاء الدين",
          "ياسمين",
          "الجني",
          "النمر الوردي",
          "باغز باني",
          "سكوبي دو",
          "سوبرمان",
          "باتمان",
          "الرجل العنكبوت",
          "سلاحف النينجا",
          "بوكيمون"
        ]
      },
      "medium": {
        "prompt": "اذكروا اسما من القائمة المقفولة لشخصيات وأماكن كرتون معروفة. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "قاع الهامور",
          "نيمو",
          "دوري",
          "إلسا",
          "آنا",
          "أولاف",
          "شريك",
          "فيونا",
          "الحمار",
          "تيمون",
          "بومبا",
          "سكار",
          "زينة",
          "عبسي",
          "لولو",
          "سابق",
          "لاحق",
          "غريندايزر",
          "القناص",
          "سالي",
          "فلونة",
          "جزيرة الكنز",
          "افتح يا سمسم",
          "نعمان",
          "ملسون",
          "دبدوب",
          "هزيم الرعد",
          "ماوكلي",
          "بالو",
          "باغهيرا",
          "دامبو",
          "بامبي",
          "بينوكيو",
          "سندريلا",
          "بيتر بان"
        ]
      },
      "hard": {
        "prompt": "اذكروا اسما من القائمة المقفولة لشخصيات كرتون تحتاج تفكيرا. العدد 35، وما خارج القائمة لا يحسب.",
        "answers": [
          "شرشبيل",
          "سنفور",
          "سنفورة",
          "بابا سنفور",
          "الحطاب",
          "هيثم",
          "ياسر",
          "وليد",
          "روبن",
          "الجوكر",
          "بياض الثلج",
          "الأقزام السبعة",
          "وودي",
          "باز",
          "سلينكي",
          "السيد بطاطس",
          "مارلن",
          "غيل",
          "زازو",
          "رفيق",
          "ساسوكي",
          "ناروتو",
          "كاكاشي",
          "ساكورا",
          "غارا",
          "لوفي",
          "زورو",
          "نامي",
          "سانجي",
          "غوكو",
          "فيجيتا",
          "بيكاتشو",
          "آريا",
          "سونيك",
          "تيلز"
        ]
      }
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
            "ذرة",
            "خلية",
            "نسيج",
            "عضو"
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
          "q": "رتبوا خطوات عمل علم ورقي",
          "items": [
            "رسم",
            "تلوين",
            "قص",
            "لصق"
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
          "q": "رتبوا دورة الماء",
          "items": [
            "تبخر",
            "تكثف",
            "سحاب",
            "مطر"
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
          "q": "رتبوا أحداث الأسد الملك",
          "items": [
            "ولادة سمبا",
            "خروج سمبا",
            "عودة سمبا",
            "استعادة العرش"
          ]
        },
        {
          "q": "رتبوا كرتونات حسب ظهورها المعروف",
          "items": [
            "توم وجيري",
            "هايدي",
            "كابتن ماجد",
            "سبونج بوب"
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
