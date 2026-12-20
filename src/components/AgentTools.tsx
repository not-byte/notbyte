"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Tool = {
  name: string;
  description: string;
  inputSchema: {type: "object"; properties: Record<string, never>};
  annotations: {readOnlyHint: true};
  execute: () => Promise<{content: {type:"text"; text:string}[]}>;
};
type Host = {modelContext?: {
  registerTool(tool: Tool, options?: {signal: AbortSignal}): void | Promise<unknown>;
  unregisterTool?(name: string): void;
}};

export default function AgentTools() {
  const pathname = usePathname();
  useEffect(() => {
    if (!document.querySelector('head link[type="text/markdown"]')) return;
    const context = (document as Host).modelContext ?? (navigator as Host).modelContext;
    if (!context?.registerTool) return;
    const controller = new AbortController();
    const name = "read_notbyte_page";
    const tool: Tool = {
      name,
      description: "Read this public notByte page in Markdown in its current language. Includes no user input.",
      inputSchema: {type:"object", properties:{}},
      annotations: {readOnlyHint:true},
      async execute() {
        const link = document.querySelector<HTMLLinkElement>('head link[rel="alternate"][type="text/markdown"]');
        if (!link) throw Error("No public document available");
        const path = new URL(link.href).pathname;
        if (!/^\/markdown\/[a-z0-9_-]+\.md$/.test(path)) throw Error("Invalid document");
        const response = await fetch(path, {credentials:"omit", redirect:"error"});
        if (!response.ok || response.headers.get("content-type")?.includes("html")) throw Error("Document unavailable");
        return {content:[{type:"text", text:await response.text()}]};
      },
    };
    try {
      void Promise.resolve(context.registerTool(tool, {signal:controller.signal})).catch(() => undefined);
    } catch { return; }
    return () => {
      controller.abort();
      try { context.unregisterTool?.(name); } catch { /* Removed on abort. */ }
    };
  }, [pathname]);
  return null;
}
