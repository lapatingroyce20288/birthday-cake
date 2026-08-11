document.addEventListener("DOMContentLoaded", function () {

    const flame = document.querySelector(".flame");
    const cake = document.querySelector(".cake");
    const message = document.querySelector(".message");

    // Click the candle to blow it out
    flame.addEventListener("click", function () {

        flame.classList.toggle("blown");

        if (flame.classList.contains("blown")) {

            flame.style.animation = "none";
            flame.style.opacity = "0";

            message.innerHTML = `
               

                
               <p class="birthday-message">
        Happy birthday, Bebe! ❤️
        <br><br>
        Thank you for always being there for me.
        I hope you know how special you are to me.
        <br><br>
        I wish you happiness, good health,
        and more beautiful memories together.
        <br><br>
        I love you! ❤️
    </p>
`;

        } else {

            flame.style.animation =
                "flame 0.6s infinite alternate ease-in-out";

            flame.style.opacity = "1";

            message.innerHTML = `
                <div>happy birthday!</div>
                <span>Lovie</span>
            `;

        }

    });

    // Small cake movement
    cake.addEventListener("click", function () {

        cake.animate(
            [
                { transform: "translateX(-50%) rotate(0deg)" },
                { transform: "translateX(-50%) rotate(-2deg)" },
                { transform: "translateX(-50%) rotate(2deg)" },
                { transform: "translateX(-50%) rotate(0deg)" }
            ],
            {
                duration: 500,
                iterations: 1
            }
        );

    });

});