
// - - - - - INTRODUCTION TO DOM - - - - - - - - - - 

// DOM stands for Document Object Model

// browser HTML document ko ek tree-like structure mein convert karta hai, jise DOM Tree kehte hain.

// javaScript DOM ki help se HTML elements ko access, modify, create aur remove kar sakti hai. 


// - - - - - - - - - - WINDOW OBJECT - - - - - - - - - - 

// window browser ka global object hai.
// iske through hum browser ki properties aur features ko access kar sakte hain

console.log(window);

console.log(window.innerWidth);           // browser viewport ki width aur height check karna
console.log(window.innerHeight);

console.log(window.location);          // current webpage ki location information

console.log(window.history);          // browser ki browsing history access karna


// - - - - - - - - - - DOCUMENT OBJECT - - - - - - - - - - 

// document current HTML webpage ko represent karta hai, iski help se hum HTML document ke elements ko access karte hain.

console.log(document);

console.log(document.title);          // HTML document ka title access karna

console.log(document.head);          // HTML document ka head section access karna

console.log(document.body);          // hTML document ka body section access karna

console.log(document.documentElement);          // complete HTML element (html tag) access karna


// - - - - - WINDOW VS DOCUMENT - - - - - - - - - - 

// window browser ka global object hai, or document current HTML page ko represent karta hai.

console.log(window.document);          // document, window object ki property hai.


console.log(window.document === document);  // true          // check karna ki window.document aur document same hain ya nahi


// - - - - - DOM TREE - - - - - - - - - - 

// DOM Tree mein HTML elements parent-child relationship ke through connected hote hain.

console.log(document.documentElement);  // html          // document.documentElement se root HTML element milta hai.

console.log(document.head);  // head          // HTML ke head section ko access karna

console.log(document.body);  // body          // HTML ke body section ko access karna


// - - - - - DOCUMENT INFORMATION - - - - - - - - - - 


console.log(document.URL);          // current webpage ka complete URL

console.log(document.domain);          // current webpage ka domain name

console.log(document.lastModified);          // document last time kab modify hua tha

