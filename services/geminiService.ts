import { GoogleGenAI } from "@google/genai";
import { ContentRequest } from '../types';
import { BRAND_BIBLE } from '../constants';

export async function generateFanpageContent(request: ContentRequest, apiKey: string): Promise<string> {
  if (!apiKey) {
    throw new Error("API Key is required.");
  }
  
  const ai = new GoogleGenAI({ apiKey });
  const { goal, targetAudience, tone, customInstructions, customFields } = request;

  const customFieldsText = customFields
    .filter(field => field.key && field.value)
    .map(field => `*   **${field.key}:** ${field.value}`)
    .join('\n');

  const prompt = `
    Bạn là một chuyên gia quản lý mạng xã hội và người sáng tạo nội dung cho một thương hiệu trà sữa Việt Nam có tên là "Chamcham". 
    Nhiệm vụ của bạn là viết một bài đăng cho Fanpage Facebook dựa trên thông tin thương hiệu và yêu cầu cụ thể sau đây.

    **BỘ NHẬN DIỆN THƯƠNG HIỆU: CHAMCHAM**
    ---
    ${BRAND_BIBLE}
    ---

    **YÊU CẦU CHO BÀI VIẾT MỚI**
    *   **Mục tiêu:** ${goal}
    *   **Đối tượng khách hàng:** ${targetAudience}
    *   **Giọng văn (Tone):** ${tone}
    *   **Hướng dẫn thêm:** ${customInstructions || 'Không có'}
    ${customFieldsText ? `\n**CÁC YẾU TỐ TÙY CHỈNH THÊM:**\n${customFieldsText}` : ''}

    **HƯỚNG DẪN DÀNH CHO BẠN:**
    1.  Viết bài đăng bằng tiếng Việt.
    2.  Tuân thủ nghiêm ngặt giọng văn của thương hiệu Chamcham: Trẻ trung, Vui vẻ, Gần gũi, Trendy. Sử dụng emoji và ngôn ngữ teen một cách tiết chế và phù hợp như đã nêu.
    3.  Kết hợp các chi tiết liên quan từ bộ nhận diện thương hiệu (ví dụ: sản phẩm cụ thể, chương trình khuyến mãi, slogan, hashtag).
    4.  Đầu ra chỉ nên là nội dung bài đăng, sẵn sàng để sao chép và dán lên Fanpage Facebook. Không bao gồm bất kỳ bình luận hay lời giới thiệu nào của riêng bạn như "Đây là bài đăng:".
    5.  Định dạng bài viết sao cho hấp dẫn, dễ đọc trên Facebook, sử dụng ngắt dòng và emoji hợp lý.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating content from Gemini API:", error);
    if (error instanceof Error && error.message.includes('API key not valid')) {
       throw new Error("Invalid API Key. Please check your key and try again.");
    }
    throw new Error("Failed to generate content.");
  }
}