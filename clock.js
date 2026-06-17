function showTime() {
    let d = new Date();

    document.getElementById("time").innerHTML =
        d.toLocaleTimeString();

    document.getElementById("date").innerHTML =
        d.toDateString();
}

showTime();
setInterval(showTime, 1000);