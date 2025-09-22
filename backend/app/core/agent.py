# /backend/app/core/agent.py

import asyncio
from sqlalchemy.orm import Session
from pydantic import ValidationError

from ..db import crud
from ..models import pydantic_models
from .llm_handler import LLMHandler
from .scraper import scrape_page_content
from .verifier import get_source_score

async def run_research_agent(db: Session, job_id: str):
    """
    The main orchestration function for the AI research agent.
    This function runs in the background and performs the research tasks.
    """
    llm_handler = LLMHandler()

    try:
        # 1. Retrieve the job from the database
        db_job = crud.get_job(db, job_id)
        if not db_job:
            print(f"Job {job_id} not found.")
            return

        # 2. Update job status to IN_PROGRESS
        crud.update_job_status(db, job_id, pydantic_models.JobStatusEnum.IN_PROGRESS)

        # 3. Use LLM to decompose the query (simulated for now)
        # In a real-world scenario, this would generate multiple search queries.
        # For this MVP, we'll use a hard-coded URL to simulate a search result.
        search_query = db_job.query
        
        # 4. Scrape data from a source
        # This is a simplified step; the full version would use search engine results.
        source_url = "https://www.reuters.com/markets/commodities/solar-panels-are-cheaper-than-ever-why-isnt-us-adopting-more-2023-11-20/"
        scraped_text = await scrape_page_content(source_url)
        
        if not scraped_text:
            raise Exception("Failed to scrape content.")
            
        # 5. Verify the source
        source_score = get_source_score(source_url)
        source_domain = source_url.split('/')[2]

        # 6. Use LLM to extract structured data from the text
        extracted_data = llm_handler.extract_data_and_charts(scraped_text, search_query)

        if not extracted_data:
            raise Exception("Failed to extract data from content.")

        # 7. Construct the final JobResult pydantic model
        final_result = pydantic_models.JobResult(
            job_id=job_id,
            query=db_job.query,
            summary=extracted_data.get("summary", "No summary found."),
            charts=[pydantic_models.ChartData(**chart) for chart in extracted_data.get("charts", [])],
            sources=[pydantic_models.Source(
                title=f"Scraped from {source_domain}",
                url=source_url,
                domain=source_domain,
                score=source_score
            )]
        )

        # 8. Update the job with the final result
        crud.update_job_result(db, job_id, final_result)
        
    except Exception as e:
        print(f"An error occurred during research for job {job_id}: {e}")
        # Update job status to FAILED on any exception
        crud.update_job_status(db, job_id, pydantic_models.JobStatusEnum.FAILED)
    finally:
        # Make sure the database session is closed, even on failure
        db.close()