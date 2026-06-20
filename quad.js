const readline = require('readline');
const discriminant = 0;
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter the coefficient a: ", (a) => {
    rl.question("Enter the coefficient b: ", (b) => {
        rl.question("Enter the coefficient c: ", (c) => {
            const num1 = parseFloat(a);
            const num2 = parseFloat(b);
            const num3 = parseFloat(c);
            const discriminant = num2**2 - 4*num1*num3;
            
            if (discriminant > 0) 
            {
                const root1 = (-num2 + Math.sqrt(discriminant)) / (2*num1);
                const root2 = (-num2 - Math.sqrt(discriminant)) / (2*num1);
                console.log(`The roots are real and different: ${root1} and ${root2}`);
                rl.close();
                process.exit(0);
            }
            else if (discriminant === 0)
            {
                const root = -num2 / (2*num1);
                console.log(`The roots are real and the same: ${root}`);
                rl.close();
                process.exit(0);
            }
            else 
            {
                console.log("The roots are complex and different.");
                rl.close();
                process.exit(0);
            }
        });
    });
});
