import { FastifyInstance } from 'fastify';

interface AIResponse {
  content: string;
  model: string;
  usage?: any;
}

export class AIService {
  private claudeApiKey: string;
  private openaiApiKey: string;

  constructor() {
    this.claudeApiKey = process.env.CLAUDE_API_KEY || '';
    this.openaiApiKey = process.env.OPENAI_API_KEY || '';
  }

  async generatePropertyDescription(propertyData: any): Promise<string> {
    const prompt = `Опиши нерухомість: ${propertyData.type}, ${propertyData.rooms} кімнат, ${propertyData.areaTotal}м², район ${propertyData.district}, ціна $${propertyData.price}. Створи привабливий опис для оголошення.`;

    try {
      // Спочатку пробуємо Claude
      if (this.claudeApiKey) {
        return await this.callClaude(prompt);
      }
      
      // Якщо немає Claude, пробуємо ChatGPT
      if (this.openaiApiKey) {
        return await this.callChatGPT(prompt);
      }

      // Fallback опис
      return this.generateFallbackDescription(propertyData);
    } catch (error) {
      console.error('AI service error:', error);
      return this.generateFallbackDescription(propertyData);
    }
  }

  private async callClaude(prompt: string): Promise<string> {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': this.claudeApiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 500,
        messages: [{
          role: 'user',
          content: prompt
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`Claude API error: ${response.status}`);
    }

    const data = await response.json();
    return data.content[0].text;
  }

  private async callChatGPT(prompt: string): Promise<string> {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.openaiApiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [{
          role: 'user',
          content: prompt
        }],
        max_tokens: 500
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  }

  private generateFallbackDescription(propertyData: any): string {
    return `Чудова ${propertyData.type.toLowerCase()} в районі ${propertyData.district}! ${propertyData.rooms} кімнат, загальна площа ${propertyData.areaTotal}м². Ідеальне розташування, зручна транспортна розв'язка. Ціна: $${propertyData.price}.`;
  }

  async analyzePropertyMarket(propertyData: any): Promise<any> {
    const prompt = `Проаналізуй ринок нерухомості для: ${propertyData.type}, район ${propertyData.district}, ціна $${propertyData.price}. Надай рекомендації щодо ціни та стратегії продажу.`;

    try {
      if (this.claudeApiKey) {
        return await this.callClaude(prompt);
      }
      
      if (this.openaiApiKey) {
        return await this.callChatGPT(prompt);
      }

      return 'Аналіз ринку недоступний без AI API ключів.';
    } catch (error) {
      console.error('Market analysis error:', error);
      return 'Помилка аналізу ринку.';
    }
  }
}

// Реєстрація сервісу в Fastify
export async function registerAIService(fastify: FastifyInstance) {
  const aiService = new AIService();
  
  // Додаємо сервіс до fastify instance
  fastify.decorate('aiService', aiService);
  
  // Типи для TypeScript
  fastify.decorate('aiService', aiService);
}

// Розширення типу FastifyInstance
declare module 'fastify' {
  interface FastifyInstance {
    aiService: AIService;
  }
} 