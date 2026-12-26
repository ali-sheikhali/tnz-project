import { ProductType } from "../types/productTypes";

export const products: ProductType[] = [
  {
    id: 1,
    title: "روغن لنج",
    slug: "sea-oil-1",
    image: "/image/products/SHIRE_20w-50_ch-4_cf-4.png",
    description:
      "روغن لنج با کیفیت بالا و فرمولاسیون مقاوم در برابر رطوبت و خوردگی، مناسب برای موتورهای قایق و تجهیزات دریایی.",
    categoryId: 1,

    expandedDescription: [
      {
        title: "محافظت قدرتمند از موتور",
        paragraphs: [
          "این روغن با فرمولاسیون ویژه به کاهش اصطکاک و سایش قطعات موتور کمک می‌کند و عملکرد پایدار موتور را در شرایط کاری مختلف فراهم می‌سازد.",
        ],
        features: [
          "محافظت از قطعات موتور در برابر سایش",
          "کاهش اصطکاک بین قطعات متحرک",
          "کمک به افزایش طول عمر موتور",
        ],
      },
      {
        title: "عملکرد در شرایط دریایی",
        paragraphs: [
          "این محصول برای استفاده در تجهیزات و موتورهای دریایی طراحی شده و به محافظت از موتور در شرایط کاری دشوار کمک می‌کند.",
        ],
        features: [
          "مناسب برای کاربردهای دریایی",
          "کمک به محافظت در برابر خوردگی",
          "عملکرد مناسب در شرایط کاری سخت",
        ],
      },
    ],

    specifications: [
      { title: "نوع محصول", value: "روغن موتور دریایی" },
      { title: "گرانروی", value: "20W-50" },
      { title: "حجم بسته‌بندی", value: "20 لیتر" },
      { title: "کاربرد", value: "موتورهای دریایی" },
    ],

    approvals: [
      "API CH-4",
      "API CF-4",
    ],

    downloads: [
      {
        title: "کاتالوگ محصول",
        file: "/files/products/sea-oil-1/catalog.pdf",
        fileType: "PDF",
        fileSize: "2 MB",
      },
      {
        title: "برگه اطلاعات فنی محصول",
        file: "/files/products/sea-oil-1/technical-data.pdf",
        fileType: "PDF",
        fileSize: "1 MB",
      },
    ],
  },

  {
    id: 2,
    title: "روغن جت اسکی",
    slug: "sea-oil-2",
    image: "/image/products/MARINE, 2-STROKE, TC, 1L.png",
    description:
      "روغن جت اسکی با کیفیت بالا و فرمولاسیون ویژه برای محافظت از موتورهای دو زمانه و تجهیزات دریایی.",

    categoryId: 1,

    expandedDescription: [
      {
        title: "محافظت از موتورهای دو زمانه",
        paragraphs: [
          "این محصول برای روانکاری موتورهای دو زمانه طراحی شده و به کاهش اصطکاک و محافظت از قطعات داخلی موتور کمک می‌کند.",
        ],
        features: [
          "محافظت از قطعات موتور در برابر سایش",
          "کمک به عملکرد روان موتور",
          "کاهش تشکیل رسوبات ناشی از احتراق",
        ],
      },
      {
        title: "عملکرد در تجهیزات دریایی",
        paragraphs: [
          "فرمولاسیون این روغن برای استفاده در تجهیزات دریایی و موتورهای جت اسکی در نظر گرفته شده است.",
        ],
        features: [
          "مناسب برای کاربردهای دریایی",
          "کمک به حفظ عملکرد موتور",
          "محافظت از قطعات داخلی موتور",
        ],
      },
    ],

    specifications: [
      { title: "نوع محصول", value: "روغن موتور دو زمانه" },
      { title: "نوع موتور", value: "Two Stroke" },
      { title: "حجم بسته‌بندی", value: "1 لیتر" },
      { title: "کاربرد", value: "موتور جت اسکی" },
    ],

    approvals: [
      "TC",
    ],

    downloads: [
      {
        title: "کاتالوگ محصول",
        file: "/files/products/sea-oil-2/catalog.pdf",
        fileType: "PDF",
        fileSize: "1 MB",
      },
    ],
  },
];