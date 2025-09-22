
from sqlalchemy.orm import Session
import uuid

from .. import models
from ..models import pydantic_models, sqlalchemy_models


def create_job(db: Session, research_request: pydantic_models.ResearchRequest) -> sqlalchemy_models.ResearchJob:
    """
    Creates and saves a new research job in the database.
    """
    job_id = str(uuid.uuid4())
    db_job = sqlalchemy_models.ResearchJob(
        id=job_id, 
        job_id=job_id,
        query=research_request.query,
        status=pydantic_models.JobStatusEnum.PENDING
    )
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    return db_job

def get_job(db: Session, job_id: str) -> sqlalchemy_models.ResearchJob | None:
    """
    Retrieves a job from the database by its job_id.
    """
    return db.query(sqlalchemy_models.ResearchJob).filter(sqlalchemy_models.ResearchJob.job_id == job_id).first()

def update_job_status(db: Session, job_id: str, status: pydantic_models.JobStatusEnum) -> sqlalchemy_models.ResearchJob | None:
    """
    Updates the status of a specific job.
    """
    db_job = get_job(db, job_id)
    if db_job:
        db_job.status = status
        db.commit()
        db.refresh(db_job)
    return db_job

def update_job_result(db: Session, job_id: str, result: pydantic_models.JobResult) -> sqlalchemy_models.ResearchJob | None:
    """
    Updates the final result of a completed job.
    """
    db_job = get_job(db, job_id)
    if db_job:
        db_job.status = pydantic_models.JobStatusEnum.SUCCESS
        db_job.results = result.dict()
        db.commit()
        db.refresh(db_job)
    return db_job
