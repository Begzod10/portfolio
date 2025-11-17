// Define the allowed link types
export type LinkType = "link" | "file" | "email" | "location";

// A single link item
export interface LinkItem {
   name: string; // e.g. "Github", "Resume"
   url: string; // can be http(s), mailto:, file path, or plain text (for location)
   type: LinkType; // discriminates behavior
}

// Whole JSON structure
export interface LinksData {
   links: LinkItem[];
}
