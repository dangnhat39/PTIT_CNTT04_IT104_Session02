const phoneBooks = [];

const addContact = (name, phone, email) =>
    phoneBooks.push({ name, phone, email });

const displayContact = () =>
    phoneBooks.length
        ? phoneBooks.forEach((c, i) =>
            console.log(`${i + 1}. ${c.name} - ${c.phone} - ${c.email}`)
        )
        : console.log("Danh bạ trống.");

addContact("Nam", "0911222333", "nam@gmail.com");
addContact("Linh", "0988999000", "linh@yahoo.com");

displayContact();
