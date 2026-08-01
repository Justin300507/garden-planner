from typing import Optional
from pydantic import BaseModel, Field

class PlotCreate(BaseModel):
    model_config = {"from_attributes": True}
    dimensions: str = Field(min_length=1)
    location: str = Field(min_length=1)

class PlotUpdate(BaseModel):
    model_config = {"from_attributes": True}
    dimensions: Optional[str] = Field(None, min_length=1)
    location: Optional[str] = Field(None, min_length=1)

class PlotResponse(BaseModel):
    id: int
    dimensions: Optional[str] = None
    location: Optional[str] = None

    class Config:
        from_attributes = True