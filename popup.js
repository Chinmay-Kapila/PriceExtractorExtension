var priceData = [];

document.getElementById("extractButton").onclick = function () {

    chrome.tabs.query(
        { active: true, currentWindow: true },
        function (tabs) {

            chrome.tabs.sendMessage(
                tabs[0].id,
                { action: "extract" },

                function (response) {

                    if (!response) {
                        document.getElementById("result").innerHTML =
                            "No prices found.";
                        return;
                    }
                    priceData = response;
                    var text = "";
                    for (var i = 0; i < priceData.length; i++) {
                        text += "<b>" + priceData[i].item + "</b> : " + priceData[i].price + "<br>";
                    }
                    if (text == "") {
                        text = "No prices found.";
                    }
                    document.getElementById("result").innerHTML = text;
                }
            );
        }
    );
};


document.getElementById("downloadButton").onclick = function () {

    var csv = "Date,Item,Price\n";
    var today = new Date().toLocaleDateString();
    for (var i = 0; i < priceData.length; i++) {
        csv += today + "," + priceData[i].item + "," + priceData[i].price + "\n";
    }

    var blob = new Blob(
        [csv],
        { type: "text/csv" }
    );
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "prices.csv";
    link.click();

};