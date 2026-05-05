// Create worksheet inputs
for (let i = 1; i <= 10; i++) {
    let input = document.createElement("input");
    input.placeholder = "Worksheet " + i + " (30)";
    input.id = "ws" + i;
    document.getElementById("worksheets").appendChild(input);
}

// Toggle views
function showTheory() {
    document.getElementById("theory").classList.remove("hidden");
    document.getElementById("hybrid").classList.add("hidden");
}

function showHybrid() {
    document.getElementById("hybrid").classList.remove("hidden");
    document.getElementById("theory").classList.add("hidden");
}

// THEORY CALCULATION
function calcTheory() {
    let assignment = +document.getElementById("assignment").value;
    let attendance = +document.getElementById("attendance").value;
    let mst1 = +document.getElementById("mst1").value;
    let mst2 = +document.getElementById("mst2").value;
    let quiz = +document.getElementById("quiz").value;
    let surprise = +document.getElementById("surprise").value;

    let mst_avg = (mst1 + mst2) / 2;
    let mst_weighted = (mst_avg / 20) * 10;
    let surprise_weighted = (surprise / 12) * 4;

    let total = assignment + attendance + mst_weighted + quiz + surprise_weighted;

    document.getElementById("theoryResult").innerText =
        "Total Internal = " + total.toFixed(2) + " / 40";
}

// HYBRID CALCULATION
function calcHybrid() {
    let practical_eval = +document.getElementById("practical_eval").value;
    let attendance = +document.getElementById("attendance_h").value;
    let surprise = +document.getElementById("surprise_h").value;
    let practical_mst = +document.getElementById("practical_mst").value;

    let worksheet_total = 0;
    for (let i = 1; i <= 10; i++) {
        let val = +document.getElementById("ws" + i).value;
        worksheet_total += (val / 30) * 2;
    }

    let quiz = +document.getElementById("quiz_h").value;
    let assignment = +document.getElementById("assignment_h").value;
    let mst1 = +document.getElementById("mst1_h").value;
    let mst2 = +document.getElementById("mst2_h").value;

    let practical_eval_w = (practical_eval / 40) * 20;
    let surprise_w = (surprise / 12) * 4;
    let practical_mst_w = (practical_mst / 10) * 4;

    let mst_avg = (mst1 + mst2) / 2;
    let mst_weighted = (mst_avg / 20) * 5;

    let total = practical_eval_w + attendance + surprise_w +
                practical_mst_w + worksheet_total +
                quiz + assignment + mst_weighted;

    document.getElementById("hybridResult").innerText =
        "Total Internal = " + total.toFixed(2) + " / 70";
}