import { Injectable } from "@nestjs/common";

export interface GenerateImagesInput {
  taskId: string;
  productImageUrl: string;
  sceneImageUrl: string;
  gender: string;
  ethnicityStyle: string;
  shotType: string;
  visualStyle: string;
}

@Injectable()
export class AiService {
  async generateImages(input: GenerateImagesInput): Promise<Buffer[]> {
    const prompt = [
      "Fashion editorial model image.",
      `Gender: ${input.gender}.`,
      `Ethnicity style: ${input.ethnicityStyle}.`,
      `Shot type: ${input.shotType}.`,
      `Visual style: ${input.visualStyle}.`,
      "Use uploaded white background apparel product as the key garment.",
      "Blend it into the uploaded scene image with realistic lighting and clean SaaS-friendly ecommerce quality.",
    ].join(" ");

    return Array.from({ length: 3 }, (_, index) => this.buildPlaceholderSvg(input.taskId, prompt, index + 1));
  }

  private buildPlaceholderSvg(taskId: string, prompt: string, index: number) {
    const safePrompt = prompt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1365" viewBox="0 0 1024 1365">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f6fbfa" />
            <stop offset="100%" stop-color="#d7ece5" />
          </linearGradient>
        </defs>
        <rect width="1024" height="1365" fill="url(#bg)" rx="48" />
        <rect x="80" y="80" width="864" height="1205" rx="36" fill="#ffffff" opacity="0.82" />
        <text x="120" y="180" fill="#0f766e" font-size="38" font-family="Arial">Nano Banana Placeholder</text>
        <text x="120" y="240" fill="#10201c" font-size="28" font-family="Arial">Task: ${taskId}</text>
        <text x="120" y="300" fill="#10201c" font-size="26" font-family="Arial">Variant ${index}</text>
        <foreignObject x="120" y="360" width="784" height="760">
          <div xmlns="http://www.w3.org/1999/xhtml" style="font-family: Arial; font-size: 24px; color: #2b3e39; line-height: 1.55;">
            ${safePrompt}
          </div>
        </foreignObject>
      </svg>`;

    return Buffer.from(svg);
  }
}
