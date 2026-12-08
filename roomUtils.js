export function searchRooms(rooms, query) {
  const q = query.trim().toLowerCase();
  return rooms.filter(room => room.name.toLowerCase().includes(q));
}

export function filterByCapacity(rooms, minCapacity) {
  return rooms.filter(room => room.capacity >= minCapacity);
}
