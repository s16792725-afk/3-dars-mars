alert("hozir randomni sonlar chiqishni boshledi");
let num = Math.floor(Math.random() * 100);
alert(`random orqali chiqqan son ${num}`);
let kopaytirish = num  * 2;
let bolish = num / 2;
let uch = num % 3;
alert(`endi bu sonni 2 ga kopaytiramiz ${kopaytirish} 
    endi bu sonni 2 ga bolamiz ${bolish}
    shusonni 3 ga bolganda qoldiq ${uch}
    `);