export function getCurrentDate() {
    const newDate = new Date()

    return newDate.toLocaleDateString("en", {
        year: "numeric", day: "2-digit",
        month: "numeric"
    })
}
export function getCurrentTime() {
    const newDate = new Date()

    return newDate.toLocaleTimeString("en", {
        hourCycle: "h12", timeStyle: "short"
    })
}