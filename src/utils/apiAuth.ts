import { request } from "@playwright/test";

export async function loginViaApi(oktaBaseUrl: string, username: string, password: string) {
    const apiContext = await request.newContext({ baseURL: oktaBaseUrl });

    try {
        const response = await apiContext.post("/api/v1/authn", {
            data: { username, password }
        });

        const data = await response.json();

        if (!response.ok()) {
            throw new Error(`API login failed: ${response.status()} ${JSON.stringify(data)}`);
        }

        // Okta usually returns sessionToken
        if (!data.sessionToken) {
            throw new Error(`No sessionToken returned. Keys: ${Object.keys(data).join(", ")}`);
        }

        return data; // includes sessionToken
    } finally {
        await apiContext.dispose();
    }
}

