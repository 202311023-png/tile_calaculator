function showExtraOptions() {

    let height = parseInt(document.getElementById("height").value);
    let design = document.getElementById("design").value;

    let extraSection = document.getElementById("extraSection");
    let extraType = document.getElementById("extraType");

    extraType.innerHTML = "";

    if (height > 6) {

        extraSection.style.display = "block";

        if (design === "hl1hl2") {

            extraType.innerHTML = `
                <option value="D">D</option>
                <option value="HL1">HL1</option>
                <option value="HL2">HL2</option>
                <option value="L">L</option>
            `;

        } else {

            extraType.innerHTML = `
                <option value="D">D</option>
                <option value="HL1">HL1</option>
                <option value="L">L</option>
            `;
        }

    } else {

        extraSection.style.display = "none";
    }
}

function formatPieces(pieces) {

    let boxes = Math.floor(pieces / 6);
    let rem = pieces % 6;

    return `${pieces} pieces = ${boxes} boxes + ${rem} pieces`;
}

function calculateTiles() {

    let length = parseFloat(document.getElementById("length").value);
    let height = parseInt(document.getElementById("height").value);
    let design = document.getElementById("design").value;

    if (!length || !height) {
        alert("Please enter Length and Height");
        return;
    }

    let extra = "";

    if (height > 6) {
        extra = document.getElementById("extraType").value;
    }

    let tilesPerRow = Math.ceil(length / 1.5);

    let D = 0;
    let HL1 = 0;
    let HL2 = 0;
    let L = 0;

    if (design === "hl1hl2") {

        D = 2;
        HL1 = 1;
        HL2 = 1;
        L = 2;

        let extraRows = height - 6;

        if (extraRows > 0) {

            if (extra === "D") D += extraRows;
            if (extra === "HL1") HL1 += extraRows;
            if (extra === "HL2") HL2 += extraRows;
            if (extra === "L") L += extraRows;
        }

    } else {

        D = 2;
        HL1 = 2;
        L = 2;

        let extraRows = height - 6;

        if (extraRows > 0) {

            if (extra === "D") D += extraRows;
            if (extra === "HL1") HL1 += extraRows;
            if (extra === "L") L += extraRows;
        }
    }

    let dPieces = D * tilesPerRow;
    let hl1Pieces = HL1 * tilesPerRow;
    let hl2Pieces = HL2 * tilesPerRow;
    let lPieces = L * tilesPerRow;

    let totalTiles = dPieces + hl1Pieces + hl2Pieces + lPieces;

    document.getElementById("result").innerHTML = `

        <h2 class="result-heading">Tile Calculation Result</h2>

        <div class="result-card">
            <div class="result-title">D Tiles</div>
            <div class="result-value">
                ${formatPieces(dPieces)}
            </div>
        </div>

        <div class="result-card">
            <div class="result-title">HL1 Tiles</div>
            <div class="result-value">
                ${formatPieces(hl1Pieces)}
            </div>
        </div>

        ${
            design === "hl1hl2"
            ?
            `
            <div class="result-card">
                <div class="result-title">HL2 Tiles</div>
                <div class="result-value">
                    ${formatPieces(hl2Pieces)}
                </div>
            </div>
            `
            :
            ""
        }

        <div class="result-card">
            <div class="result-title">L Tiles</div>
            <div class="result-value">
                ${formatPieces(lPieces)}
            </div>
        </div>

        <div class="summary-card">

            <h3>Summary</h3>

            <p>
                <strong>Total Tiles:</strong>
                ${totalTiles}
            </p>

            <p>
                <strong>Total Requirement:</strong>
                ${Math.floor(totalTiles / 6)}
                boxes + ${totalTiles % 6} pieces
            </p>

        </div>

    `;
}