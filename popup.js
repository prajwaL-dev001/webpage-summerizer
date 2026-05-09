document.getElementById("summarizeBtn").addEventListener("click", async () => {

  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: getPageText
  }, (results) => {

    let text = results[0].result;

    let summary = text.split(" ").slice(0, 50).join(" ");

    document.getElementById("output").innerText =
      summary + "...";
  });
});

function getPageText() {
  return document.body.innerText;
}