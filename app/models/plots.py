from app.database import Base
from sqlalchemy import Column, Integer, Text
from sqlalchemy.orm import relationship

class Plot(Base):
    __tablename__ = 'plots'
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, nullable=False)
    dimensions = Column(Text, nullable=False)
    location = Column(Text, nullable=False)

    # Example of a relationship if needed in the future
    # plants = relationship("Plant")