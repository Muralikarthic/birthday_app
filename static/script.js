let t = [
    "Hey...",
    "I wanted to do something different for you 🙂",
    "So I made this...",
    "Just for you 💙"
];

let i = 0;
let j = 0;
let c = "";

function type() {
    if (i < t.length) {
        if (j < t[i].length) {
            c += t[i][j];
            document.getElementById("text").innerHTML = c;
            j++;
            setTimeout(type, 90);
        } else {
            c = "";
            j = 0;
            i++;
            setTimeout(type, 1400);
        }
    } else {
        document.getElementById("next").style.display = "inline-block";
    }
}

function goNext() {
    window.location.href = "/quiz";
}

window.onload = type;

let qs = [
    {
        q: "Who is more stubborn? 😏",
        o: ["Me", "You"]
    },
    {
        q: "Who texts first most of the time?",
        o: ["Me", "You"]
    },
    {
        q: "Who is always right? (be honest 😌)",
        o: ["Me", "You"]
    }
];

let qi = 0;

function loadQ() {
    if (!document.getElementById("q")) return;

    document.getElementById("q").innerText = qs[qi].q;

    let op = "";
    qs[qi].o.forEach((x) => {
        op += `<button onclick="nextQ()">${x}</button><br><br>`;
    });

    document.getElementById("options").innerHTML = op;
}

function nextQ() {
    qi++;
    if (qi < qs.length) {
        loadQ();
    } else {
        window.location.href = "/final";
    }
}

window.onload = function () {
    if (document.getElementById("q")) {
        loadQ();
    } else {
        type();
    }
};

let m = "You’re honestly one of the most interesting people I know. " +
        "You can be mad sometimes… but I wouldn’t change that 😄 " +
        "Stay the same, and maybe… slightly less dramatic 😭";

let mi = 0;

function showMsg() {
    if (!document.getElementById("msg")) return;

    if (mi < m.length) {
        document.getElementById("msg").innerHTML += m[mi];
        mi++;
        setTimeout(showMsg, 40);
    }
}

function extra() {
    alert("Thanks for existing 🙂");
}

window.onload = function () {
    if (document.getElementById("msg")) {
        showMsg();
    } else if (document.getElementById("q")) {
        loadQ();
    } else {
        type();
    }
};

function extra() {
    document.body.innerHTML = `
    <div style="color:white;text-align:center;margin-top:20%;">
        <h1>🎁 Your gift?</h1>
        <p style="font-size:22px;margin-top:20px;">
            You have to meet me to get it 😏
        </p>
    </div>
    `;
}

let music = null;

function playMusic() {
    music = document.getElementById("music");
    if (music) {
        let playing = localStorage.getItem("music");

        if (!playing) {
            music.play();
            localStorage.setItem("music", "true");
        }
    }
}

window.onload = function () {
    playMusic();

    if (document.getElementById("msg")) {
        showMsg();
    } else if (document.getElementById("q")) {
        loadQ();
    } else {
        type();
    }
};