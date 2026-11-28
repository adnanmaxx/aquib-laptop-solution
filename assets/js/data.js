const SEED_PRODUCTS=[
 {
  "id": "hp-pavilion-15",
  "name": "HP Pavilion 15",
  "category": "New Laptops",
  "price": 52999,
  "oldPrice": 58999,
  "condition": "New",
  "specs": "Intel Core i5 \u00b7 16GB RAM \u00b7 512GB SSD \u00b7 15.6\" FHD",
  "rating": 4.7,
  "badge": "New",
  "desc": "A powerful everyday laptop for work, study and entertainment with a bright Full HD display."
 },
 {
  "id": "dell-inspiron-14",
  "name": "Dell Inspiron 14",
  "category": "New Laptops",
  "price": 56999,
  "oldPrice": 62999,
  "condition": "New",
  "specs": "Intel Core i5 \u00b7 16GB RAM \u00b7 512GB SSD \u00b7 14\" FHD",
  "rating": 4.6,
  "badge": "New",
  "desc": "Compact, premium and fast \u2014 ideal for professionals on the move."
 },
 {
  "id": "lenovo-ideapad-slim-3",
  "name": "Lenovo IdeaPad Slim 3",
  "category": "New Laptops",
  "price": 42999,
  "oldPrice": 47999,
  "condition": "New",
  "specs": "AMD Ryzen 5 \u00b7 8GB RAM \u00b7 512GB SSD \u00b7 15.6\" FHD",
  "rating": 4.5,
  "badge": "Best Value",
  "desc": "Slim, light and reliable performance at a great price."
 },
 {
  "id": "dell-latitude-5410",
  "name": "Dell Latitude 5410",
  "category": "Second-Hand Laptops",
  "price": 24999,
  "oldPrice": 29999,
  "condition": "Second-Hand",
  "specs": "Intel Core i5 10th Gen \u00b7 8GB RAM \u00b7 256GB SSD \u00b7 14\"",
  "rating": 4.4,
  "badge": "Checked",
  "desc": "Fully tested business laptop, cleaned and ready to use with shop warranty support."
 },
 {
  "id": "hp-elitebook-840-g7",
  "name": "HP EliteBook 840 G7",
  "category": "Second-Hand Laptops",
  "price": 32999,
  "oldPrice": 37999,
  "condition": "Second-Hand",
  "specs": "Intel Core i5 10th Gen \u00b7 16GB RAM \u00b7 512GB SSD \u00b7 14\"",
  "rating": 4.6,
  "badge": "Premium",
  "desc": "Premium business build, excellent battery and keyboard, fully serviced."
 },
 {
  "id": "lenovo-thinkpad-t480",
  "name": "Lenovo ThinkPad T480",
  "category": "Second-Hand Laptops",
  "price": 21999,
  "oldPrice": 25999,
  "condition": "Second-Hand",
  "specs": "Intel Core i5 8th Gen \u00b7 8GB RAM \u00b7 256GB SSD \u00b7 14\"",
  "rating": 4.4,
  "badge": "Checked",
  "desc": "The legendary durable ThinkPad \u2014 perfect for students and office work."
 },
 {
  "id": "macbook-air-m1-refurb",
  "name": "Apple MacBook Air M1 \u2014 Refurbished",
  "category": "Refurbished Laptops",
  "price": 58999,
  "oldPrice": 69999,
  "condition": "Refurbished",
  "specs": "Apple M1 \u00b7 8GB RAM \u00b7 256GB SSD \u00b7 13.3\" Retina",
  "rating": 4.8,
  "badge": "Refurbished",
  "desc": "Professionally refurbished, battery health checked, cleaned and updated."
 },
 {
  "id": "hp-probook-440-g8-refurb",
  "name": "HP ProBook 440 G8 \u2014 Refurbished",
  "category": "Refurbished Laptops",
  "price": 28999,
  "oldPrice": 33999,
  "condition": "Refurbished",
  "specs": "Intel Core i5 11th Gen \u00b7 8GB RAM \u00b7 512GB SSD \u00b7 14\"",
  "rating": 4.5,
  "badge": "Refurbished",
  "desc": "Refurbished to like-new working condition with fresh thermal service."
 },
 {
  "id": "wireless-mouse",
  "name": "Wireless Mouse",
  "category": "Accessories",
  "price": 799,
  "oldPrice": 999,
  "condition": "New",
  "specs": "2.4GHz \u00b7 Silent clicks \u00b7 USB receiver",
  "rating": 4.5,
  "badge": "Accessory",
  "desc": "Comfortable wireless mouse with long battery life."
 },
 {
  "id": "laptop-bag-156",
  "name": "Laptop Bag 15.6-inch",
  "category": "Accessories",
  "price": 999,
  "oldPrice": 1299,
  "condition": "New",
  "specs": "Padded \u00b7 Water-resistant \u00b7 Multiple pockets",
  "rating": 4.4,
  "badge": "Accessory",
  "desc": "Padded protection for your laptop and accessories."
 },
 {
  "id": "ssd-512-nvme",
  "name": "SSD 512GB NVMe",
  "category": "Parts",
  "price": 3499,
  "oldPrice": 4299,
  "condition": "New",
  "specs": "NVMe Gen3 \u00b7 Up to 3500 MB/s \u00b7 Fitting available in shop",
  "rating": 4.7,
  "badge": "Part",
  "desc": "Make any laptop dramatically faster. Fitting and data transfer available in shop."
 },
 {
  "id": "ram-16-ddr4",
  "name": "RAM 16GB DDR4 Laptop",
  "category": "Parts",
  "price": 2799,
  "oldPrice": 3299,
  "condition": "New",
  "specs": "DDR4 3200MHz \u00b7 SODIMM \u00b7 Fitting available in shop",
  "rating": 4.6,
  "badge": "Part",
  "desc": "Upgrade multitasking instantly. Free compatibility check in shop."
 }
];
const SEED_SERVICES=[
 {
  "id": "screen",
  "name": "Screen Replacement",
  "price": 3499,
  "time": "Same day*",
  "desc": "Cracked, flickering or blank display replaced with quality panels."
 },
 {
  "id": "battery",
  "name": "Battery Replacement",
  "price": 1999,
  "time": "30\u201360 mins*",
  "desc": "Swollen, draining or not charging battery replaced and tested."
 },
 {
  "id": "keyboard",
  "name": "Keyboard Replacement",
  "price": 1299,
  "time": "Same day*",
  "desc": "Missing, stuck or liquid-damaged keys and full keyboards."
 },
 {
  "id": "motherboard",
  "name": "Motherboard / Chip-Level Repair",
  "price": 1499,
  "time": "1\u20133 days*",
  "desc": "No-power, short circuit and chip-level diagnosis and repair."
 },
 {
  "id": "upgrade",
  "name": "SSD & RAM Upgrade",
  "price": 499,
  "time": "30\u201360 mins*",
  "desc": "Labour for upgrades \u2014 parts extra. Includes speed check. *Plus parts cost."
 },
 {
  "id": "data",
  "name": "Data Recovery",
  "price": 1999,
  "time": "1\u20133 days*",
  "desc": "Recovery from faulty drives, deleted files and failed laptops."
 },
 {
  "id": "software",
  "name": "Software / OS Installation",
  "price": 499,
  "time": "Same day*",
  "desc": "Windows/OS install, drivers, antivirus and essential software."
 },
 {
  "id": "charging",
  "name": "Charging Port Repair",
  "price": 899,
  "time": "Same day*",
  "desc": "Loose or damaged DC jack / charging port repair and replacement."
 },
 {
  "id": "hinge",
  "name": "Hinge & Body Repair",
  "price": 1199,
  "time": "1\u20132 days*",
  "desc": "Broken hinges, base panels and body fitting."
 }
];
const DEFAULT_SETTINGS={shopName:'Aquib Laptop Solution',address:'Bismillah Market, Sopore near Bus Adda, 193201',phone:'077809 38612',email:'aaqiblaptopsolucion@gmail.com',whatsapp:'+91 77809 38612',announcement:'New, second-hand & refurbished laptops — plus expert repairs in Sopore.'};
