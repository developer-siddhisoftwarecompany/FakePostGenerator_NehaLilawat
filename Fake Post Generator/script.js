function openTab(event, tabName) {
    let contents = document.querySelectorAll('.tab-content');
    let buttons = document.querySelectorAll('.menu-btn');

    contents.forEach(content => content.classList.remove('active'));
    buttons.forEach(btn => btn.classList.remove('active'));

    document.getElementById(tabName).classList.add('active');
    event.currentTarget.classList.add('active');
}

// Instagram Functions
function showText() {
    document.getElementById("output").innerText = document.getElementById("myInput").value;
    document.getElementById("output2").innerText = document.getElementById("myInput").value;
}
function showLocation() { document.getElementById("location").innerText = document.getElementById("locations").value; }
function showLikes() { document.getElementById("like").innerText = document.getElementById("likes").value; }
function showCaption() { document.getElementById("caption").innerText = document.getElementById("captions").value; }
function showComment() { document.getElementById("comment").innerText = document.getElementById("comments").value; }
function showTime() { document.getElementById("time").innerText = document.getElementById("times").value; }
function toggleBadge(value) {
    const badge = document.getElementById("badge");
    badge.style.display = (value === "show") ? "inline-block" : "none";
}

// Upload Functions
function uploadImage(inputId, previewId) {
    const input = document.getElementById(inputId);
    input.click();
    input.addEventListener("change", function () {
        const file = this.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (e) {
            document.getElementById(previewId).innerHTML = `<img src="${e.target.result}" alt="Image">`;
        };
        reader.readAsDataURL(file);
    }, { once: true });
}

function uploadInstaProfile() { uploadImage("instaProfileInput", "instaProfilePreview"); }
function uploadInstaPost() { uploadImage("instaPostInput", "instaPostPreview"); }
function uploadFbProfile() { uploadImage("fbProfileInput", "fbProfilePreview"); }
function uploadFbPost() { uploadImage("fbPostInput", "fbPostPreview"); }
function uploadLiProfile() { uploadImage("liProfileInput", "liProfilePreview"); }
function uploadLiPost() { uploadImage("liPostInput", "liPostPreview"); }
function uploadXProfile() { uploadImage("xProfileInput", "xProfilePreview"); }
function uploadgmailProfile() { uploadImage("gmailProfileInput", "gmailProfilePreview"); }

// Download / Share / Copy
function downloadPost(boxId) {
    const box = document.getElementById(boxId);
    html2canvas(box, { scale: 2, useCORS: true, allowTaint: true }).then(canvas => {
        const link = document.createElement("a");
        link.download = "post.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    });
}

function sharePost(boxId) {
    const box = document.getElementById(boxId);
    html2canvas(box, { scale: 2, useCORS: true, allowTaint: true }).then(canvas => {
        canvas.toBlob(blob => {
            const file = new File([blob], "post.png", { type: "image/png" });
            if (navigator.share) navigator.share({ files: [file], title: "My Post", text: "Check this out" });
            else alert("Sharing not supported on this browser");
        });
    });
}

function copyPost(boxId) {
    const box = document.getElementById(boxId);
    html2canvas(box, { scale: 2, useCORS: true, allowTaint: true }).then(canvas => {
        canvas.toBlob(blob => {
            const item = new ClipboardItem({ "image/png": blob });
            navigator.clipboard.write([item]);
            alert("Image copied to clipboard!");
        });
    });
}

// Instagram buttons
function downloadinstaPost() { downloadPost("instaBox"); }
function shareinstaPost() { sharePost("instaBox"); }
function copyinstaPost() { copyPost("instaBox"); }

// Facebook buttons
function fbusername() { document.getElementById("showfbusername").innerText = document.getElementById("fbuser").value; }
function fbTime() { document.getElementById("showfbtime").innerText = document.getElementById("fbtime").value; }
function fbCaption() { document.getElementById("showfbcaption").innerText = document.getElementById("fbcaption").value; }
function fbLike() { document.getElementById("showfblike").innerText = document.getElementById("fblike").value; }
function fbComment() { document.getElementById("showfbcomment").innerText = document.getElementById("fbcomment").value; }
function downloadfbPost() { downloadPost("fbBox"); }
function sharefbPost() { sharePost("fbBox"); }
function copyfbPost() { copyPost("fbBox"); }



// LinkedIn buttons
function liUsername() { document.getElementById("showliusername").innerText = document.getElementById("liusername").value; }
function liSkill() { document.getElementById("showliskill").innerText = document.getElementById("liskill").value; }
function liCaption() { document.getElementById("showlicaption").innerText = document.getElementById("licaption").value; }
function liLike() { document.getElementById("showlilike").innerText = document.getElementById("lilike").value; }
function liTime() { document.getElementById("showlitime").innerText = document.getElementById("litime").value; }
function downloadliPost() { downloadPost("liBox"); }
function shareliPost() { sharePost("liBox"); }
function copyliPost() { copyPost("liBox"); }

// X / Twitter buttons
function xusername() { document.getElementById("showxusername").innerText = document.getElementById("xuser").value; }
function xId() { document.getElementById("showxid").innerText = document.getElementById("xid").value; }
function xCaption() { document.getElementById("showxcaption").innerText = document.getElementById("xcaption").value; }
function xtime() { document.getElementById("showxtime").innerText = document.getElementById("xtime").value; }
function xdate() { document.getElementById("showxdate").innerText = document.getElementById("xdate").value; }
function downloadxPost() { downloadPost("xBox"); }
function sharexPost() { sharePost("xBox"); }
function copyxPost() { copyPost("xBox"); }

// Gmail buttons
function sendermail() { document.getElementById("showsenderemail").innerText = document.getElementById("sendergmail").value; document.getElementById("showsenderemail2").innerText = document.getElementById("sendergmail").value; }
function receivermail() { document.getElementById("showreceiveremail").innerText = document.getElementById("receivergmail").value; document.getElementById("showreceiveremail2").innerText = document.getElementById("receivergmail").value; }
function DataTime() { document.getElementById("showDT").innerText = document.getElementById("gmaildt").value; }
function subject() { document.getElementById("showSubject").innerText = document.getElementById("gmailsub").value; }
function mail() { document.getElementById("showemail").innerText = document.getElementById("typemail").value; }
function Name() { document.getElementById("showname").innerText = document.getElementById("gmailname").value; document.getElementById("showname2").innerText = document.getElementById("gmailname").value; }
function toggleBox() {
    const box = document.getElementById("box");
    const btn = document.getElementById("btn");
    if (box.style.display === "none" || box.style.display === "") {
        box.style.display = "block"; btn.innerText = "▼";
    } else { box.style.display = "none"; btn.innerText = "▲"; }
}
function downloadgmail() { downloadPost("gmailBox"); }
function sharegmail() { sharePost("gmailBox"); }
function copygmail() { copyPost("gmailBox"); }
