// Applies the saved colours before the page is drawn, so there is no flash.
try { document.documentElement.dataset.tone = localStorage.getItem("tone") || "petal"; } catch { document.documentElement.dataset.tone = "petal"; }
