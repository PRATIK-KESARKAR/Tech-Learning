"use server";

import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { jsonrepair } from 'jsonrepair';

// Load environment variables
dotenv.config();

// Create the Google Generative AI client
const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GOOGLE_API_KEY!);

interface OutputFormat {
  [key: string]: string | string[] | OutputFormat;
}

export async function strict_output(
  system_prompt: string,
  user_prompt: string | string[],
  output_format: OutputFormat,
  default_category: string = "",
  output_value_only: boolean = false,
  model: string = "gemini-1.5-pro", // Default model
  temperature: number = 1,
  num_tries: number = 1,
  verbose: boolean = false
): Promise<{
  question: string;
  answer: string;
}[]> {
  const list_input: boolean = Array.isArray(user_prompt);
  const dynamic_elements: boolean = /<.*?>/.test(JSON.stringify(output_format));
  const list_output: boolean = /\[.*?\]/.test(JSON.stringify(output_format));
  let error_msg: string = "";

  for (let i = 0; i < num_tries; i++) {
    let output_format_prompt: string = `\nYou are to output the following in json format: ${JSON.stringify(
      output_format
    )}. \nDo not put quotation marks or escape character \\ in the output fields.`;

    if (list_output) {
      output_format_prompt += `\nIf output field is a list, classify output into the best element of the list.`;
    }

    if (dynamic_elements) {
      output_format_prompt += `\nAny text enclosed by < and > indicates you must generate content to replace it.`;
    }

    if (list_input) {
      output_format_prompt += `\nGenerate a list of json, one json for each input element.`;
    }

    // Combine system prompt, output format, and error message
    const full_prompt = system_prompt + output_format_prompt + error_msg;

    try {
      // Initialize the Gemini model
      const modelInstance = genAI.getGenerativeModel({ model });
      const chat = modelInstance.startChat({
        history: [],
      });

      // Generate response
      const result = await chat.sendMessage(full_prompt + `\nUser Input: ${user_prompt}`);
      const textResponse = result.response.text();

      if (verbose) {
        console.log("Full Prompt:", full_prompt);
        console.log("User Input:", user_prompt);
        console.log("Gemini Response:", textResponse);
      }

      let res = textResponse.replace(/```json\s*([\s\S]*?)\s*```/g, '$1'); // Remove backticks

      // Fix extra spaces and incorrect quotes
      res = res
        .replace(/""/g, '"') // Remove duplicate double quotes
        .replace(/:\s*"([^"]*?)"([^",}])/g, ': "$1\\"$2') // Handle nested quotes
        .replace(/\\"/g, '"') // Remove escaped quotes
        .replace(/\s*([,\{\[])\s*/g, '$1') // Remove unnecessary spaces before commas or braces
        .replace(/\s*([,\}\]])\s*/g, '$1') // Remove unnecessary spaces after commas or braces
        .replace(/""/g, '"'); // Clean up any remaining empty quotes

      // Clean the entire response
      let output: any;
      try {
        // Attempt to parse the cleaned response as JSON
        res = jsonrepair(res); // Attempt to fix the malformed JSON
        output = JSON.parse(res); // Parse JSON
        console.log("Cleaned Response:", output);
      } catch (error) {
        console.error("Failed to parse JSON:", res);
        throw new Error(`Invalid JSON received from AI model. Error: ${error.message}`);
      }

      // If list_input is true, ensure that the output is an array
      if (list_input) {
        if (!Array.isArray(output)) {
          throw new Error("Output format not in a list of JSON.");
        }
      } else {
        output = [output]; // Wrap in an array if not a list_input
      }

      // Process the output based on the provided output_format
      for (let index = 0; index < output.length; index++) {
        for (const key in output_format) {
          if (/<.*?>/.test(key)) continue; // Skip dynamic elements
          if (!(key in output[index])) {
            throw new Error(`${key} not found in JSON output.`);
          }

          // Handle array choices if applicable
          if (Array.isArray(output_format[key])) {
            const choices = output_format[key] as string[];
            if (Array.isArray(output[index][key])) {
              output[index][key] = output[index][key][0];
            }
            if (!choices.includes(output[index][key]) && default_category) {
              output[index][key] = default_category;
            }
            if (output[index][key].includes(":")) {
              output[index][key] = output[index][key].split(":")[0];
            }
          }
        }

        if (output_value_only) {
          output[index] = Object.values(output[index]);
          if (output[index].length === 1) {
            output[index] = output[index][0];
          }
        }
      }

      return list_input ? output : output[0];
    } catch (e) {
      error_msg = `\n\nResult: ${e.message}\n\nError message: ${e}`;
      console.error("Exception occurred:", e);
    }
  }

  return []; // Return empty array if all attempts fail
}
