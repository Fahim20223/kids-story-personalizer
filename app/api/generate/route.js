import { NextResponse } from "next/server";
import replicate from "@/lib/replicate";
import fs from "fs";
import path from "path";

// Helper to convert buffer to data URI
const toDataUri = (buffer, mimeType) =>
  `data:${mimeType};base64,${buffer.toString("base64")}`;

export async function POST(request) {
  if (!process.env.REPLICATE_API_TOKEN) {
    return NextResponse.json(
      { error: "REPLICATE_API_TOKEN is not set" },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("image");

    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const faceImageUri = toDataUri(buffer, file.type);

    // Read the template image
    const templatePath = path.join(process.cwd(), "public", "template.png");
    const templateBuffer = fs.readFileSync(templatePath);
    const templateImageUri = toDataUri(templateBuffer, "image/png");

    const output = await replicate.run(
      "wangfuyun/instantid:c64558e244b449985922338317704c3527d8259e80252575797371d37452d375",
      {
        input: {
          image: templateImageUri,
          face_image: faceImageUri,
          prompt: "A cute child astronaut floating in space, flat vector art style, vibrant colors, children's book illustration",
          negative_prompt: "photorealistic, photograph, 3d, ugly, deformed",
          style_strength: 20,
          ip_adapter_scale: 0.8,
          control_strength: 0.8,
        }
      }
    );

    return NextResponse.json({ output });
  } catch (error) {
    console.error("Error generating image:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate image" },
      { status: 500 }
    );
  }
}
