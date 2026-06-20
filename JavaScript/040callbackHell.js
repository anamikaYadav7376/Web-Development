// callback Hell = situation in javascript that callbacks are nexted within other callbacks 
// to the degree where code is difficult to read


setTimeout(() => {
    console.log("Task 1");

    setTimeout(() => {
        console.log("Task 2");

        setTimeout(() => {
            console.log("Task 3");

            setTimeout(() => {
                console.log("Task 4");
            }, 1000);

        }, 1000);

    }, 1000);

}, 1000);
