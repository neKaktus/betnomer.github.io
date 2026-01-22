// Данные для номеров (25 номеров как в ТЗ)
const numbersData = [
    {
        id: 1,
        category: "Абсолютные",
        number: "+7 (999) 777-77-77",
        badge: "Золотые",
        type: "absolute"
    },
    {
        id: 2,
        category: "Абсолютные",
        number: "+7 (905) 555-55-55",
        badge: "Золотые",
        type: "absolute"
    },
    {
        id: 3,
        category: "Повторяющиеся",
        number: "+7 (900) 393-93-93",
        badge: "",
        type: "repeat"
    },
    {
        id: 4,
        category: "Повторяющиеся",
        number: "+7 (977) 600-00-00",
        badge: "",
        type: "repeat"
    },
    {
        id: 5,
        category: "Красивые",
        number: "+7 (916) 111-11-11",
        badge: "",
        type: "beautiful"
    },
    {
        id: 6,
        category: "Красивые",
        number: "+7 (985) 222-22-22",
        badge: "",
        type: "beautiful"
    },
    {
        id: 7,
        category: "Зеркальные",
        number: "+7 (903) 333-33-33",
        badge: "",
        type: "mirror"
    },
    {
        id: 8,
        category: "Зеркальные",
        number: "+7 (926) 444-44-44",
        badge: "",
        type: "mirror"
    },
    {
        id: 9,
        category: "Серебраные",
        number: "+7 (909) 555-55-55",
        badge: "Серебраные",
        type: "silver"
    },
    {
        id: 10,
        category: "Серебраные",
        number: "+7 (925) 666-66-66",
        badge: "Серебраные",
        type: "silver"
    },
    {
        id: 11,
        category: "Абсолютные",
        number: "+7 (999) 888-88-88",
        badge: "Золотые",
        type: "absolute"
    },
    {
        id: 12,
        category: "Абсолютные",
        number: "+7 (905) 111-11-11",
        badge: "Золотые",
        type: "absolute"
    },
    {
        id: 13,
        category: "Повторяющиеся",
        number: "+7 (900) 101-01-01",
        badge: "",
        type: "repeat"
    },
    {
        id: 14,
        category: "Повторяющиеся",
        number: "+7 (977) 202-02-02",
        badge: "",
        type: "repeat"
    },
    {
        id: 15,
        category: "Красивые",
        number: "+7 (916) 303-03-03",
        badge: "",
        type: "beautiful"
    },
    {
        id: 16,
        category: "Красивые",
        number: "+7 (985) 404-04-04",
        badge: "",
        type: "beautiful"
    },
    {
        id: 17,
        category: "Зеркальные",
        number: "+7 (903) 505-05-05",
        badge: "",
        type: "mirror"
    },
    {
        id: 18,
        category: "Зеркальные",
        number: "+7 (926) 606-06-06",
        badge: "",
        type: "mirror"
    },
    {
        id: 19,
        category: "Серебраные",
        number: "+7 (909) 707-07-07",
        badge: "Серебраные",
        type: "silver"
    },
    {
        id: 20,
        category: "Серебраные",
        number: "+7 (925) 808-08-08",
        badge: "Серебраные",
        type: "silver"
    },
    {
        id: 21,
        category: "Абсолютные",
        number: "+7 (999) 999-99-99",
        badge: "Золотые",
        type: "absolute"
    },
    {
        id: 22,
        category: "Абсолютные",
        number: "+7 (905) 000-00-00",
        badge: "Золотые",
        type: "absolute"
    },
    {
        id: 23,
        category: "Повторяющиеся",
        number: "+7 (900) 909-09-09",
        badge: "",
        type: "repeat"
    },
    {
        id: 24,
        category: "Повторяющиеся",
        number: "+7 (977) 808-08-08",
        badge: "",
        type: "repeat"
    },
    {
        id: 25,
        category: "Красивые",
        number: "+7 (916) 707-07-07",
        badge: "",
        type: "beautiful"
    }
];

// Данные для тарифов (5 тарифов как в ТЗ)
const tariffsData = [
    {
        id: 1,
        operator: "Beeline",
        data: "50 ГБ",
        minutes: "1500 мин.",
        price: "399 ₽/мес."
    },
    {
        id: 2,
        operator: "МЕГАФОН",
        data: "70 ГБ",
        minutes: "2000 мин.",
        price: "499 ₽/мес."
    },
    {
        id: 3,
        operator: "МТС",
        data: "100 ГБ",
        minutes: "3000 мин.",
        price: "599 ₽/мес."
    },
    {
        id: 4,
        operator: "Tele2",
        data: "30 ГБ",
        minutes: "1000 мин.",
        price: "299 ₽/мес."
    },
    {
        id: 5,
        operator: "Yota",
        data: "80 ГБ",
        minutes: "2500 мин.",
        price: "549 ₽/мес."
    }
];

// Telegram аккаунт для отправки данных (замените на свой)
const TELEGRAM_ACCOUNT = "https://t.me/bestnomer_bot";