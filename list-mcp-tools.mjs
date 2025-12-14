import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { SSEClientTransport } from "@modelcontextprotocol/sdk/client/sse.js";
import fs from "fs/promises";

async function main() {
    const transport = new SSEClientTransport(new URL("http://127.0.0.1:3845/sse"));
    const client = new Client({ name: "figma-fetcher", version: "1.0.0" }, { capabilities: {} });

    try {
        await client.connect(transport);
        const tools = await client.listTools();
        await fs.writeFile("tools_output.json", JSON.stringify(tools, null, 2));
        console.log("Tools written to tools_output.json");
        await client.close();
    } catch (error) {
        console.error(error);
    }
}

main();
