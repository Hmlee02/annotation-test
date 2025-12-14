import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { SSEClientTransport } from "@modelcontextprotocol/sdk/client/sse.js";
import fs from "fs/promises";

async function main() {
    const transport = new SSEClientTransport(new URL("http://127.0.0.1:3845/sse"));
    const client = new Client({ name: "figma-fetcher", version: "1.0.0" }, { capabilities: {} });

    try {
        await client.connect(transport);

        // Call get_design_context for the specific node
        const result = await client.callTool({
            name: "get_design_context",
            arguments: {
                nodeId: "2123:1074", // Converted 2123-1074 to 2123:1074 as per Figma ID convention
                clientFrameworks: "react, next.js, tailwindcss",
                clientLanguages: "typescript",
                forceCode: true
            }
        });

        await fs.writeFile("design_output.json", JSON.stringify(result, null, 2));
        console.log("Design data written to design_output.json");

        await client.close();
    } catch (error) {
        console.error(error);
    }
}

main();
