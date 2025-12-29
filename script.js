const SHEET_URL = "https://docs.google.com/spreadsheets/d/1ZjpYb5ie0MLGhj9nDXlMJ0JC7XLg2cVtzFNLWNL87BA/export?format=csv";

let dictionaryData = [];

fetch(SHEET_URL)
    .then(res => res.text())
    .then(csv => {
        dictionaryData = parseCSV(csv);
    });

function parseCSV(csv) {
    const lines = csv.split("\n");
    const headers = lines[0].split(",");

    return lines.slice(1).map(line => {
        const values = line.split(",");
        let obj = {};
        headers.forEach((h, i) => {
            obj[h.trim()] = values[i]?.trim();
        });
        return obj;
    });
}

document.getElementById("searchInput").addEventListener("input", function () {
    const keyword = this.value.toLowerCase();
    const resultDiv = document.getElementById("result");

    const results = dictionaryData.filter(item =>
        item["Từ vựng"]?.toLowerCase().includes(keyword)
    );

    resultDiv.innerHTML = results.map(item => `
        <div class="card bg-white p-4 rounded-xl shadow mb-4">
            <h2 class="text-xl font-bold text-blue-600">${item["Từ vựng"]}</h2>
            <p class="italic text-gray-500">${item["Từ loại"]}</p>
            <p><strong>Nghĩa:</strong> ${item["Nghĩa"]}</p>
            <div class="bg-blue-50 p-2 mt-2 rounded">
                <strong>Ví dụ:</strong> ${item["Ví dụ"]}
            </div>
        </div>
    `).join("");
});
