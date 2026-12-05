export async function onRequestPost(context) {
  try {
    const { request, env } = context;
    const body = await request.json();

    const productType = body.productType || "";
    const niche = body.niche || "";
    const style = body.style || "";
    const quote = body.quote || "";
    const audience = body.audience || "";

    const prompt = `
You are an Etsy SEO expert.

Create Etsy listing content in English for a digital design product.

Return ONLY valid JSON with this exact structure:
{
  "title": "",
  "short_description": "",
  "tags": [],
  "materials": [],
  "seo_keywords": []
}

Rules:
- title: max 140 characters
- short_description: 2 to 4 sentences
- tags: exactly 13 tags
- each tag should be short and Etsy-friendly
- materials: relevant materials or file types
- seo_keywords: useful search phrases
- no markdown
- no explanations outside JSON

Product type: ${productType}
Niche: ${niche}
Style: ${style}
Quote/Text on design: ${quote}
Target audience: ${audience}
`;

    const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
      messages: [
        {
          role: "system",
          content: "You create Etsy SEO content and must respond with valid JSON only."
        },
        {
          role: "user",
          content: prompt
        }
      ]
    });

    let outputText = "";
    if (result.response) {
      outputText = result.response;
    } else if (result.result && result.result.response) {
      outputText = result.result.response;
    } else {
      outputText = JSON.stringify(result);
    }

    return new Response(outputText, {
      headers: {
        "content-type": "application/json; charset=UTF-8",
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        error: true,
        message: error.message || "Unknown error"
      }),
      {
        status: 500,
        headers: {
          "content-type": "application/json; charset=UTF-8",
          "Access-Control-Allow-Origin": "*"
        }
      }
    );
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}
