
const form = document.getElementById("firForm");
const result = document.getElementById("result");
const output = document.getElementById("output");
const downloadBtn = document.getElementById("downloadBtn");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const location = document.getElementById("location").value.trim();
    const date = document.getElementById("date").value;
    const language = document.getElementById("language").value;
    const description = document.getElementById("description").value.trim();

    if (!name || !location || !date || !description) {
        alert("Please complete all required fields.");
        return;
    }

    const labels = language === "Telugu" ? {
        title: "ప్రాథమిక సంఘటన వివరాల ముసాయిదా",
        name: "పేరు",
        location: "సంఘటన స్థలం",
        date: "సంఘటన తేదీ",
        description: "సంఘటన వివరణ",
        notice: "ఇది ప్రాథమిక సమాచారం మాత్రమే. అధికారిక FIR కాదు."
    } : {
        title: "PRELIMINARY INCIDENT INFORMATION DRAFT",
        name: "Name",
        location: "Incident Location",
        date: "Incident Date",
        description: "Incident Description",
        notice: "This is a preliminary draft, not an officially registered FIR."
    };

    const draft = `${labels.title}

${labels.name}: ${name}
${labels.location}: ${location}
${labels.date}: ${date}

${labels.description}:
${description}

NOTICE:
${labels.notice}

Please review and verify all details with the appropriate authorities.`;

    output.textContent = draft;
    result.hidden = false;
});


downloadBtn.addEventListener("click", function() {
    const content = output.textContent;

    if (!content.trim()) {
        alert("Please prepare the draft first.");
        return;
    }

    const blob = new Blob(
        ["\uFEFF" + content],
        { type: "text/plain;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "AI_FIR_Guard_Preliminary_Draft.txt";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(url), 1000);
});
