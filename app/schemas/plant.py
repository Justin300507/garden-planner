from datetime import datetime
from datetime import date
from pydantic import BaseModel, Field
from typing import Optional

class PlantCreate(BaseModel):
    model_config = {"from_attributes": True}
    name: str = Field(min_length=1)
    planting_date: date  # ISO format date string
    plot_id: int  # Added plot_id as required field

class PlantUpdate(BaseModel):
    model_config = {"from_attributes": True}
    name: Optional[str] = Field(min_length=1, default=None)
    planting_date: Optional[date] = None  # ISO format date string

class PlantResponse(BaseModel):
    id: int
    name: Optional[str] = None
    planting_date: date  # ISO format date string

    class Config:
        from_attributes = True