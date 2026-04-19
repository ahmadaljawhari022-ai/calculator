// 1. تحديد العناصر الأساسية من الصفحة
const display = document.getElementById('display_area');
const buttons = document.querySelectorAll('button');

// 2. إضافة مستمع لكل زر
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.innerText;
        processInput(value);
    });
});

// 3. الدالة الرئيسية لمعالجة الأزرار
const processInput=(value) => {
    let current = display.innerText;

    switch (value) {
        case 'C':
            display.innerText = ''; // مسح الشاشة
            break;

        case 'DL':
            display.innerText = current.slice(0, -1); // حذف آخر حرف
            break;

        case '=':
            calculateFinalResult(); // الحساب النهائي
            break;

        case 'π':
            display.innerText += Math.PI.toFixed(4);
            break;

        case 'e':
            display.innerText += Math.E.toFixed(4);
            break;

        case 'x²':
            if (current) display.innerText = Math.pow(evalClean(current), 2);
            break;

        case 'xʸ':
            display.innerText += '**'; // الرمز البرمجي للقوة
            break;

        case '²√x':
            if (current) display.innerText = Math.sqrt(evalClean(current));
            break;

        case '10ˣ':
            if (current) display.innerText = Math.pow(10, evalClean(current));
            break;

        case 'log':
            if (current) display.innerText = Math.log10(evalClean(current));
            break;

        case 'ln':
            if (current) display.innerText = Math.log(evalClean(current));
            break;

        case 'n!':
            if (current) display.innerText = factorial(parseInt(current));
            break;

        case '1/x':
            if (current) display.innerText = 1 / evalClean(current);
            break;

        case '|x|':
            if (current) display.innerText = Math.abs(evalClean(current));
            break;

        case '+/-':
            if (current) display.innerText = evalClean(current) * -1;
            break;

        case 'mod':
            display.innerText += '%';
            break;

        default:
            // للأرقام والعمليات العادية (+، -، ×، ÷)
            display.innerText += value;
            break;
    }
}
// الله يسامحك يا استاذ عمار دنيا واخرة 

// 4. دالة تنظيف النص وحسابه
const calculateFinalResult =() => {
    try {
        let expression = display.innerText;
        // تحويل الرموز النصية لرموز برمجية
        expression = expression.replace(/x/g, '*').replace(/÷/g, '/');
        
        // حساب المعادلة
        const result = eval(expression);
        display.innerText = Number.isInteger(result) ? result : result.toFixed(4);
    } catch {
        display.innerText = "Error";
    }
}

// دالة مساعدة لتنظيف المدخلات قبل العمليات العلمية
const evalClean =(text)=> {
    try {
        return eval(text.replace(/×/g, '*').replace(/÷/g, '/'));
    } catch {
        return 0;
    }
}

// دالة حساب المضروب (Factorial)
const  factorial =(n) => {
    if (n < 0) return "Error";
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
}

