# room-booking

Университет аудиторияларын брондауға арналған консольдік жүйе (JavaScript, Node.js).

## Талаптар

- Node.js 18 немесе жоғары

## Іске қосу

```bash
node main.js
```

Бұл команда тест сценарийлерін орындап, нәтижесін консольге шығарады.

## Құрылым

```
room-booking/
├── data/
│   └── data.js              # rooms және bookings деректері
├── utils/
│   └── roomUtils.js         # searchRooms, filterByCapacity
├── services/
│   └── bookingService.js    # isRoomAvailable, createBooking
├── main.js                  # тест сценарийлері
├── architecture.md          # архитектура және блок-сызбалар
└── package.json
```

Толық сипаттама `architecture.md` файлында берілген.

## Функциялар

- **searchRooms(rooms, query)**: аудиторияны атауы бойынша іздейді (регистрге тәуелсіз).
- **filterByCapacity(rooms, minCapacity)**: кемінде берілген орын санына ие аудиторияларды сүзеді.
- **isRoomAvailable(bookings, candidate)**: уақыт аралығы бос па, соны тексереді.
- **createBooking(rooms, bookings, candidate)**: брондау жасайды. Қате болса, бастапқы деректерді өзгертпей, себебін `error` ішінде қайтарады.
