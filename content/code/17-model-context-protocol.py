# pip install "mcp>=2"
import logging
from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError

logger = logging.getLogger(__name__)       # logs to stderr
mcp = MCPServer("invoices")

INVOICES = {"INV-1": {"customer": "Asha", "total": 120.0}}

@mcp.tool()
def get_invoice(invoice_id: str) -> dict:
    """Look up one invoice by its ID, for example INV-1."""
    logger.info("lookup %s", invoice_id)   # never print() in a stdio server
    if invoice_id not in INVOICES:
        raise ToolError(f"No invoice called {invoice_id}")
    return INVOICES[invoice_id]

if __name__ == "__main__":
    mcp.run(transport="stdio")
