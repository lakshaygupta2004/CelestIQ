// Browser calls only our own server endpoint, never the provider directly.
export default async function run(prompt) {
    const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "Unable to generate a response.");
    return body.text;
}
