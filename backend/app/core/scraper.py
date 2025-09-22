# /backend/app/core/scraper.py

import asyncio
from playwright.async_api import async_playwright
from bs4 import BeautifulSoup

async def scrape_page_content(url: str) -> str:
    """
    Scrapes the full text content from a given URL using Playwright.
    This handles pages with JavaScript-rendered content.
    """
    try:
        async with async_playwright() as p:
            browser = await p.chromium.launch()
            page = await browser.new_page()
            await page.goto(url)
            # Wait for the page to load dynamic content
            await page.wait_for_load_state('domcontentloaded')
            html_content = await page.content()
            await browser.close()

            # Use BeautifulSoup to extract clean text
            soup = BeautifulSoup(html_content, 'html.parser')
            # Extract all text, then clean it up
            text = soup.get_text(separator=' ', strip=True)
            return text
            
    except Exception as e:
        print(f"Error scraping {url}: {e}")
        return ""