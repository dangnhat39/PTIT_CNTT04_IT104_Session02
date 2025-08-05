
export function formatDate(date) {
    const d = new Date(date);
    const day = d.getDate().toString().padStart(2, "0");    // Lấy ngày, thêm số 0 phía trước nếu < 10
    const month = (d.getMonth() + 1).toString().padStart(2, "0"); // Lấy tháng (JS đếm từ 0), thêm số 0
    const year = d.getFullYear();                            // Lấy năm đầy đủ
    return `${day}/${month}/${year}`;
}
