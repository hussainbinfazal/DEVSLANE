function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    }
}
function debounce(fn, delay) {
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    }
}
function debounce(fn, delay) {
    return function (...args) {
        clearTimeout(timer);
        const timer = setTimeout(() => fn(...args), delay);
    }
}
function throttle(fn, delay) {
    let last = 0;
    return function (...args) {
        const now = Date.now();
        if (now - last > delay) {
            last = now;
            fn(...args);
        }
    }
}
function throttle(fn, delay) {
    let last = 0;
    return function (...args) {
        let now = Date.now();
        if (now - last > delay) {
            last = now;
            fn(...args);
        }
    }
}
function throttle(fn, delay) {
    let last = 0;
    return function (...args) {
        let now = Date.now();
        if (now - last > delay) {
            last = now
            fn(...args);
        }
    }
}

function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    }

}

function throttle(fn, delay) {
    let last = 0;
    return function (...args) {
        let now = Date.now();
        if (now - last > delay) {
            last = now
            fn(...args)
        }
    }
}

function debounce(fn, delay) {
    return function (...args) {
        clearTimeout(timer);
        let timer = setTimeout(() => fn(...args), delay);
    }
}


function throttle(fn, delay) {
    let last = 0;
    return function (...args) {
        let now = Date.now();
        if (now - last > delay) {
            last = now
            fn(...args)
        }
    }
}

