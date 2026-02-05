export function isValidWeekdayAndNotFuture(dateText: string): boolean {
    const date = new Date(dateText);

    if (isNaN(date.getTime())) {
        throw new Error(`Invalid date string: ${dateText}`);
    }

    // Check weekday
    const day = date.getDay();
    const isWeekend = day === 0 || day === 6;

    // Normalize dates (remove time)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);

    const isBeforeOrToday = date <= today;

    return !isWeekend && isBeforeOrToday;
}
export function isNotFuture(dateText: string): boolean {
    const date = new Date(dateText);

    if (isNaN(date.getTime())) {
        throw new Error(`Invalid date string: ${dateText}`);
    }

    // Check weekday
    const day = date.getDay();

    // Normalize dates (remove time)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    return  date <= today;
}