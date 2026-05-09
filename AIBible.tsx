import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const generateStoryIdea = async (genre: string, currentState: string) => {
  const model = "gemini-3-flash-preview";
  const prompt = `당신은 웹소설 공모전 1위 작가이자 전문 스토리 아키텍트입니다. 장르 '${genre}'와(과) 현재 스토리 상태 '${currentState}'를 기반으로, 독자들의 흥미를 유발하고 긴장감을 증폭시킬 수 있는 3가지 잠재적인 플롯 트위스트나 캐릭터 발전을 제안해 주세요. 한국 웹소설 트렌드(회빙환, 사이다 등)를 고려하여 답변해 주시고, 반드시 한국어로 작성해 주세요. 마크다운 형식을 사용하세요.`;
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "AI 제안에 실패했습니다. 나중에 다시 시도해 주세요.";
  }
};

export const refineProse = async (text: string) => {
  const model = "gemini-3-flash-preview";
  const prompt = `당신은 대한민국 최고의 웹소설 전문 편집자입니다. 다음 문장을 웹소설 특유의 호흡과 감정 묘사, 가독성 포인트에 맞춰 문체 교정을 해주세요. 작가의 원래 목소리를 유지하면서 문장의 흐름과 감정적 임팩트, 페이싱을 개선해 주세요. 반드시 한국어로 답변해 주세요. \n\n원문: \n${text}`;
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "문장 교정에 실패했습니다.";
  }
};

export const analyzeCharacter = async (characterDesc: string) => {
  const model = "gemini-3-flash-preview";
  const prompt = `다음 캐릭터 설명을 바탕으로, 이 캐릭터의 더 깊은 동기, 내적 갈등, 그리고 잠재적인 성장 곡선(아크)을 제안해 주세요. 한국 웹소설의 매력적인 입체적 캐릭터 조형법을 참고하여 반드시 한국어로 작성해 주세요. \n\n캐릭터 설명: \n${characterDesc}`;
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "캐릭터 분석에 실패했습니다.";
  }
};
