import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export class AIDesignService {
  async generateDesign(
    type: string,
    style: string,
    description?: string
  ): Promise<{ imageUrl: string; prompt: string }> {
    const prompt = this.buildPrompt(type, style, description);

    try {
      if (!process.env.OPENAI_API_KEY) {
        return this.getMockDesign(type, style);
      }

      const response = await openai.images.generate({
        model: 'dall-e-3',
        prompt,
        n: 1,
        size: '1024x1024',
        quality: 'hd',
      });

      return {
        imageUrl: response.data[0].url || this.getMockImage(type),
        prompt,
      };
    } catch (error) {
      console.error('OpenAI error:', error);
      return this.getMockDesign(type, style);
    }
  }

  private buildPrompt(type: string, style: string, description?: string): string {
    const basePrompt = `A luxury ${type.toLowerCase()} in ${style.toLowerCase()} style`;
    const materials = this.getMaterialsForStyle(style);
    const detailPrompt = description || this.getDefaultDescription(type, style);

    return `${basePrompt}, ${materials}, ${detailPrompt}. Professional product photography, white background, high resolution, jewelry catalog style.`;
  }

  private getMaterialsForStyle(style: string): string {
    const materials: Record<string, string> = {
      Modern: 'featuring 18K white gold and diamonds',
      Classic: 'crafted in 14K yellow gold with precious gemstones',
      Bohemian: 'with sterling silver and natural gemstones',
      Minimalist: 'in sleek platinum with subtle detailing',
      Vintage: 'with antique gold finish and ornate details',
      'Art Deco': 'featuring geometric patterns in rose gold',
    };

    return materials[style] || 'featuring fine precious metals';
  }

  private getDefaultDescription(type: string, style: string): string {
    return `elegant and sophisticated, perfect for special occasions, handcrafted with attention to detail`;
  }

  private getMockDesign(type: string, style: string): { imageUrl: string; prompt: string } {
    return {
      imageUrl: this.getMockImage(type),
      prompt: `Mock ${type} in ${style} style`,
    };
  }

  private getMockImage(type: string): string {
    const mockImages: Record<string, string> = {
      NECKLACE: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1024',
      BRACELET: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1024',
      EARRINGS: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1024',
      RING: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1024',
    };

    return mockImages[type] || mockImages.NECKLACE;
  }
}

export const aiDesignService = new AIDesignService();

