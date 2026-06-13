import { generateSimulatedBotResponse } from '../mockData';

export const getCafeResponse = async (userMessage: string): Promise<string> => {
  try {
    const response = await generateSimulatedBotResponse(userMessage);
    return response;
  } catch (error) {
    console.error("Simulation Error:", error);
    return "نعتذر، خيال يمر بلحظة تأمل هادئة. جرب كتابة رسالة أخرى لعله يصحو!";
  }
};
