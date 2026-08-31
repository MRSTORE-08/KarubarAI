function scrollToGenerator() {
    document.getElementById("generator").scrollIntoView({
        behavior: "smooth"
    });
}


function generateContent() {

    const business =
        document.getElementById("business").value.trim();

    const product =
        document.getElementById("product").value.trim();

    const type =
        document.getElementById("type").value;

    const result =
        document.getElementById("result");


    if (business === "" || product === "") {

        result.innerHTML =
            "⚠️ Please enter your business name and product.";

        return;
    }


    let content = "";


    if (type === "caption") {

        content =
`✨ Discover ${product} from ${business}!

Quality, style and value in one place.

📩 DM us to order today!
🚚 Delivery available.`;

    }


    else if (type === "ad") {

        content =
`🔥 SPECIAL OFFER 🔥

Introducing ${product} by ${business}.

Premium quality.
Amazing value.

📩 Contact us today to place your order!`;

    }


    else if (type === "reply") {

        content =
`Hi! 👋

Thank you for contacting ${business}.

Yes, ${product} is currently available.

Please let us know if you'd like to place an order. 😊`;

    }


    else if (type === "ideas") {

        content =
`💡 Content Ideas for ${business}

1. 🎥 Create a Reel showcasing ${product}

2. 📸 Post a high-quality product photo

3. ⭐ Share a customer review

4. 🔥 Create a limited-time offer

5. 🎬 Show how ${product} is made or packaged`;

    }


    result.innerHTML = content;
}
function openStudio() {
    window.location.href = "Studio.html";
}