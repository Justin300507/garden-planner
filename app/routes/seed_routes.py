from datetime import date
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.plants import Plant
from app.models.plots import Plot
from sqlalchemy.exc import IntegrityError

seed_router = APIRouter()

@seed_router.post("/seed")
def seed_data(db: Session = Depends(get_db)):
    # Seed plots
    plot_data = [
        {"dimensions": "10x10", "location": "Garden A"},
        {"dimensions": "15x15", "location": "Garden B"},
        {"dimensions": "20x20", "location": "Garden C"},
        {"dimensions": "25x25", "location": "Garden D"},
        {"dimensions": "30x30", "location": "Garden E"}
    ]
    for plot in plot_data:
        new_plot = Plot(**{k: v for k, v in plot.items() if k in Plot.__table__.columns.keys()})
        db.add(new_plot)
        try:
            db.commit()
        except IntegrityError:
            db.rollback()  # Skip if already exists

    # Seed plants
    plant_data = [
        {"name": "Rose", "planting_date": "2023-03-01"},
        {"name": "Tulip", "planting_date": "2023-03-15"},
        {"name": "Sunflower", "planting_date": "2023-04-01"},
        {"name": "Daisy", "planting_date": "2023-04-10"},
        {"name": "Lily", "planting_date": "2023-04-20"}
    ]
    for plant in plant_data:
        new_plant = Plant(**{k: v for k, v in plant.items() if k in Plant.__table__.columns.keys()}, planting_date=date.today())
        db.add(new_plant)
        try:
            db.commit()
        except IntegrityError:
            db.rollback()  # Skip if already exists

    return {"message": "Database seeded successfully"}