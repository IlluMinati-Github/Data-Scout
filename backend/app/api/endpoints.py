
from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session

from ..db import crud, database
from ..models import pydantic_models
from ..core import agent

router = APIRouter()

@router.post("/research", response_model=pydantic_models.Job)
def start_research_job(
    research_request: pydantic_models.ResearchRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(database.get_db)
):
    """
    Starts a new research job. This will kick off the AI agent in the background.
    """
    db_job = crud.create_job(db=db, research_request=research_request)
    
    # This is the crucial part: adding the agent to run in the background.
    background_tasks.add_task(agent.run_research_agent, db, db_job.job_id)
    
    return db_job

@router.get("/research/{job_id}/status", response_model=pydantic_models.JobStatusUpdate)
def get_job_status(job_id: str, db: Session = Depends(database.get_db)):
    """
    Pollable endpoint to get the current status and progress of a job.
    """
    db_job = crud.get_job(db, job_id=job_id)
    if db_job is None:
        raise HTTPException(status_code=404, detail="Job not found")
    
    # In a real scenario, the agent would be updating a progress log.
    # For now, we'll simulate a basic log based on status.
    progress_log = ["Query decomposed", "Searching for sources..."]
    if db_job.status == pydantic_models.JobStatusEnum.SUCCESS:
        progress_log.append("Scraping and analysis complete.")

    return pydantic_models.JobStatusUpdate(
        job_id=db_job.job_id,
        status=db_job.status,
        progress_log=progress_log
    )

@router.get("/research/{job_id}", response_model=pydantic_models.JobResult)
def get_job_results(job_id: str, db: Session = Depends(database.get_db)):
    """
    Retrieves the final results of a completed job.
    """
    db_job = crud.get_job(db, job_id=job_id)
    if db_job is None:
        raise HTTPException(status_code=404, detail="Job not found")
    if db_job.status != pydantic_models.JobStatusEnum.SUCCESS:
        raise HTTPException(status_code=400, detail=f"Job is not complete. Current status: {db_job.status}")
    if db_job.results is None:
        raise HTTPException(status_code=404, detail="Results not found for this job.")
        
    return pydantic_models.JobResult(**db_job.results)
