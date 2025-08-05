function typeConsole(type = "log") {
    const message = `Day la type: ${type}`;

    if (typeof console[type] === "function") {
        console[type](message);
    } else {
        console.log(`Phuong thuc "${type}" khong ton tai. Dung console.log mac dinh:`);
        console.log(message);
    }
}

// Gọi thử:
typeConsole();          // => console.log: Day la type: log
typeConsole("warn");    // => console.warn: Day la type: warn
typeConsole("error");   // => console.error: Day la type: error
typeConsole("abc");     // => console.log: phương thức không tồn tại, dùng log mặc định





