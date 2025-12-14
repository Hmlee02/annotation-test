import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { SSEClientTransport } from "@modelcontextprotocol/sdk/client/sse.js";

async function main() {
    const transport = new SSEClientTransport(
        new URL("http://127.0.0.1:3845/sse")
    );

    try {
        console.log("Connecting to Figma MCP...");

        const client = new Client(
            {
                name: "test-client",
                version: "1.0.0",
            },
            {
                capabilities: {},
            }
        );

        await client.connect(transport);
        console.log("Client connected!");

        const resources = await client.listResources();
        console.log("Resources:", JSON.stringify(resources, null, 2));

        await client.close();
    } catch (error) {
        console.error("Error:", error);
    }
}

main();
