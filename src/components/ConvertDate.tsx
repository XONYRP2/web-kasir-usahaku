
export default function convertData(date: Date): string {
    const offseMs: number = 7 * 60 * 60 * 1000;
    
    const startLocal = new Date(date);
    startLocal.setHours(0, 0, 0, 0,);

    const endLocal = new Date(date);
    endLocal.setHours(23, 59, 59, 999);

    const startUTC = new Date(startLocal.getTime() - offseMs).toISOString();
    const endUTC = new Date(endLocal.getTime() - offseMs)

    const filter = {
        date: `${startUTC},${endUTC}`,

    }

    return encodeURIComponent(JSON.stringify(filter))
}