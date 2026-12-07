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
                rfpId: YOUR_TEST_RFP_ID,
                firstName: "Test",
                lastName: "User",
                email: "your-controlled-test@example.com"
            })
        });

        console.log("Status:", response.status);
        console.log("Response:", await response.text());

    } catch (error) {
        console.error("Request failed:", error);
    }
})();
