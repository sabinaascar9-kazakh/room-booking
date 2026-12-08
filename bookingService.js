export function isRoomAvailable(bookings, candidate) {
  const sameRoomAndDay = bookings.filter(
    b => b.roomId === candidate.roomId && b.date === candidate.date
  );

  const overlaps = sameRoomAndDay.some(
    b => candidate.startTime < b.endTime && candidate.endTime > b.startTime
  );

  return !overlaps;
}

export function createBooking(rooms, bookings, candidate) {
  const roomExists = rooms.some(room => room.id === candidate.roomId);
  if (!roomExists) {
    return { success: false, bookings, error: "Аудитория табылмады" };
  }

  if (candidate.startTime >= candidate.endTime) {
    return { success: false, bookings, error: "Уақыт аралығы дұрыс емес" };
  }

  const idTaken = bookings.some(b => b.id === candidate.id);
  if (idTaken) {
    return { success: false, bookings, error: "Брондау ID қайталанады" };
  }

  if (!isRoomAvailable(bookings, candidate)) {
    return { success: false, bookings, error: "Уақыт аралықтары қабаттасады" };
  }

  return {
    success: true,
    bookings: [...bookings, { ...candidate }],
    error: null
  };
}
