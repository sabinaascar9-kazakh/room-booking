import { rooms, bookings } from "./data/data.js";
import { searchRooms, filterByCapacity } from "./utils/roomUtils.js";
import { createBooking } from "./services/bookingService.js";

let passed = 0;
let failed = 0;

function check(name, expected, actual) {
  const ok = JSON.stringify(expected) === JSON.stringify(actual);
  if (ok) {
    passed++;
    console.log(`✔ ${name}`);
  } else {
    failed++;
    console.log(`✘ ${name}`);
    console.log("   күтілген:", expected);
    console.log("   нақты:   ", actual);
  }
}

// 1. Атауы бойынша іздеу
const search = searchRooms(rooms, "301");
check("searchRooms: '301' табылуы керек", ["301"], search.map(r => r.name));

// 2. Сыйымдылық бойынша сүзу (кемінде 30 орын)
const capacity = filterByCapacity(rooms, 30);
check(
  "filterByCapacity: кемінде 30 орын",
  ["301", "502"],
  capacity.map(r => r.name)
);

// 3. Қабаттасатын брондау — қате болуы керек
const overlap = createBooking(rooms, bookings, {
  id: 2,
  roomId: 1,
  studentName: "Dana",
  date: "2026-12-10",
  startTime: "11:00",
  endTime: "12:00"
});
check("қабаттасу: брондау қабылданбауы керек", false, overlap.success);
check(
  "қабаттасу: қате хабарламасы",
  "Уақыт аралықтары қабаттасады",
  overlap.error
);

// 4. Бір-бірімен жалғасатын брондау — рұқсат етілуі керек
const backToBack = createBooking(rooms, bookings, {
  id: 3,
  roomId: 1,
  studentName: "Dana",
  date: "2026-12-10",
  startTime: "11:30",
  endTime: "12:30"
});
check("жалғасатын брондау: қабылдануы керек", true, backToBack.success);

// 5. Дұрыс емес уақыт аралығы — қате болуы керек
const badTime = createBooking(rooms, bookings, {
  id: 4,
  roomId: 2,
  studentName: "Dana",
  date: "2026-12-10",
  startTime: "14:00",
  endTime: "13:00"
});
check("дұрыс емес уақыт: брондау қабылданбауы керек", false, badTime.success);
check(
  "дұрыс емес уақыт: қате хабарламасы",
  "Уақыт аралығы дұрыс емес",
  badTime.error
);

// 6. Белгісіз аудитория — қате болуы керек
const unknownRoom = createBooking(rooms, bookings, {
  id: 5,
  roomId: 999,
  studentName: "Dana",
  date: "2026-12-10",
  startTime: "09:00",
  endTime: "10:00"
});
check("белгісіз аудитория: брондау қабылданбауы керек", false, unknownRoom.success);
check(
  "белгісіз аудитория: қате хабарламасы",
  "Аудитория табылмады",
  unknownRoom.error
);

console.log(`\nНәтиже: ${passed} өтті, ${failed} құлады`);
