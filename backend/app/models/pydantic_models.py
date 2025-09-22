
from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from enum import Enum

class ResearchRequest(BaseModel):
    """
    The user's initial request to start a research job.
    """
    query: str = Field(..., description="The natural language research query.")

class JobStatusEnum(str, Enum):
    """
    Enum for the status of a research job.
    """
    PENDING = "PENDING"
    IN_PROGRESS = "IN_PROGRESS"
    SUCCESS = "SUCCESS"
    FAILED = "FAILED"

class Job(BaseModel):
    """
    Represents a research job initiated by a user.
    """
    job_id: str = Field(..., description="The unique identifier for the research job.")
    status: JobStatusEnum = Field(..., description="The current status of the job.")
    query: str = Field(..., description="The original query for the job.")

    class Config:
        from_attributes = True

class Source(BaseModel):
    """
    Represents a single data source found and verified by the agent.
    """
    title: str = Field(..., description="The title of the source page or document.")
    url: str = Field(..., description="The direct URL to the source.")
    domain: str = Field(..., description="The domain name of the source URL.")
    score: int = Field(..., description="The verification score (0-100) indicating reliability.")

class ChartData(BaseModel):
    """
    Represents the data and configuration for a single chart to be displayed on the dashboard.
    """
    chart_type: str = Field(..., description="The type of chart (e.g., 'bar', 'line', 'pie').")
    title: str = Field(..., description="The title of the chart.")
    data: Dict[str, Any] = Field(..., description="The data payload for Chart.js, including labels and datasets.")

class JobResult(BaseModel):
    """
    The final, structured result of a completed research job.
    """
    job_id: str = Field(..., description="The unique identifier for the research job.")
    query: str = Field(..., description="The original research query.")
    summary: str = Field(..., description="A brief, AI-generated summary of the findings.")
    charts: List[ChartData] = Field(..., description="A list of data visualizations.")
    sources: List[Source] = Field(..., description="A list of the verified sources used.")

class JobStatusUpdate(BaseModel):
    """
    Provides a real-time status update on a job's progress for the loading screen.
    """
    job_id: str = Field(..., description="The job ID.")
    status: JobStatusEnum = Field(..., description="The overall status of the job.")
    progress_log: List[str] = Field(..., description="A log of the agent's actions so far.")

