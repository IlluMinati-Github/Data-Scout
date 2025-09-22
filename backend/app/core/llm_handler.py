# /backend/app/core/llm_handler.py

import os
import json
from typing import Dict, Any, List
import google.generativeai as genai
from pydantic import BaseModel, Field

from ..models.pydantic_models import ResearchRequest, ChartData, Source

# Configure the Gemini API
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

class LLMHandler:
    """
    A class to handle all interactions with the Gemini API for various research tasks.
    """

    def __init__(self):
        self.model = genai.GenerativeModel('gemini-1.5-pro-latest')

    def decompose_query(self, query: str) -> List[str]:
        """
        Uses the LLM to break down a complex natural language query into a list of
        specific, actionable search queries or tasks.
        
        Example: "Compare solar energy adoption in G7 nations" ->
                 ["solar energy adoption rate in United States", "solar energy adoption in UK", ...]
        """
        prompt = f"""
        You are a research assistant. Your task is to decompose the following research query into a series of specific,
        actionable search queries. Return the queries as a JSON list of strings.
        
        Research Query: "{query}"
        
        Example JSON format:
        ["query 1", "query 2", "query 3"]
        """
        response = self.model.generate_content(prompt)
        try:
            # Assumes the response is valid JSON
            return json.loads(response.text.strip())
        except (json.JSONDecodeError, AttributeError):
            print("Error parsing LLM response for query decomposition.")
            return []

    def extract_data_and_charts(self, text_data: str, original_query: str) -> Dict[str, Any]:
        """
        Extracts structured data, charts, and a summary from raw text.
        
        The prompt instructs the LLM to act as a data analyst, identifying key metrics and
        suggesting appropriate chart types.
        """
        prompt = f"""
        You are a data analyst. Your task is to analyze the following text, which was gathered from a web search
        based on the query: "{original_query}".
        
        Your output must be a single JSON object containing three keys:
        1. "summary": A concise summary of the key findings from the text.
        2. "charts": A JSON list of objects, where each object represents a single data visualization.
           Each chart object must have keys for "chart_type", "title", and "data" (following Chart.js format).
           You should identify numerical data and suggest appropriate chart types (e.g., 'bar', 'line', 'pie').
        3. "raw_data": A dictionary of the key-value pairs or tables you found in the text.
        
        
        Text Data to Analyze:
        
        {text_data}
        
        Return only the JSON object, no additional text.
        """
        response = self.model.generate_content(prompt)
        try:
            # Assumes the response is valid JSON
            return json.loads(response.text.strip())
        except (json.JSONDecodeError, AttributeError):
            print("Error parsing LLM response for data extraction.")
            return {}