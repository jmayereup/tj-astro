import type { APIRoute } from "astro";
import { getPb } from "../../lib/pocketbase";

export async function getStaticPaths() {
  try {
    const pb = await getPb();
    const records = await pb.collection("worksheets").getFullList({
      filter: 'notForBlog != true && lessonType = "custom-html"',
    });

    return records
      .filter((r) => !r.notForBlog && r.lessonType === "custom-html")
      .map((record) => ({
        params: { id: record.id },
        props: {
          html:
            typeof record.content === "string"
              ? record.content
              : record.htmlCompiled || "",
        },
      }));
  } catch (error) {
    console.warn(
      "Failed to fetch custom-html pages from PocketBase in standalone/[id].html.ts:",
      error
    );
    return [];
  }
}

export const GET: APIRoute = ({ props }) => {
  const html = typeof props?.html === "string" ? props.html : "";
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
};
