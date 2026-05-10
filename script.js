function generate() {
    document.getElementById("certName").innerText =
        document.getElementById("name").value;

   

    adjustNameSize();
}

function adjustNameSize() {
    const el = document.getElementById("certName");

    let fontSize = 40;
    el.style.fontSize = fontSize + "px";

    while (el.scrollWidth > el.offsetWidth) {
        fontSize--;
        el.style.fontSize = fontSize + "px";

        if (fontSize < 18) break; // limit
    }
}

/* 🔒 DELETE CONFIRM */
function isUnlocked() {
    return document.getElementById("confirmDelete").value === "DELETE";
}

/* SINGLE PDF */
async function downloadPDF() {
    if (!isUnlocked()) {
        alert("Type DELETE to enable download");
        return;
    }

    const { jsPDF } = window.jspdf;
    const cert = document.getElementById("certificate");

    const canvas = await html2canvas(cert, {
        scale: 3,
        useCORS: true
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
        orientation: "landscape",
        unit: "px",   // 🔥 IMPORTANT
        format: [canvas.width, canvas.height]  // 🔥 EXACT SIZE MATCH
    });

    pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);

    pdf.save("certificate.pdf");
}

/* BULK FROM JSON */
async function generateFromJSON() {
    const response = await fetch("students.json");
    const students = await response.json();

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("landscape", "px", "a4");

    for (let i = 0; i < students.length; i++) {

        document.getElementById("certName").innerText = students[i].name;
        adjustNameSize();
        document.getElementById("certEvent").innerText = students[i].event;
        document.getElementById("certDate").innerText = students[i].date;

        await new Promise(r => setTimeout(r, 300));

        const canvas = await html2canvas(document.getElementById("certificate"));
        const img = canvas.toDataURL("image/png");

        if (i > 0) pdf.addPage();
        pdf.addImage(img, "PNG", 0, 0, 1123, 794);
    }

    pdf.save("All_Certificates.pdf");
}