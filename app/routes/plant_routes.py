from datetime import date
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.plants import Plant
from app.schemas.plant import PlantCreate, PlantUpdate

plant_router = APIRouter()

@plant_router.get("/plants")
def get_plants(search: str = Query(None), plot_id: int = Query(None), limit: int = Query(50, ge=1, le=500), offset: int = Query(0, ge=0), db: Session = Depends(get_db)):
    query = db.query(Plant)
    if search:
        query = query.filter(Plant.name.ilike(f"%{search}%"))
    if plot_id:
        query = query.filter(Plant.plot_id == plot_id)
    total = query.count()
    items = query.offset(offset).limit(limit).all()
    return {"total": total, "items": items}

@plant_router.get("/plants/{id}")
def get_plant(id: int, db: Session = Depends(get_db)):
    plant = db.query(Plant).filter(Plant.id == id).first()
    if not plant:
        raise HTTPException(status_code=404, detail="Not found")
    return plant

@plant_router.post("/plants", status_code=201)
def create_plant(plant_in: PlantCreate, db: Session = Depends(get_db)):
    plant = Plant(**{k: v for k, v in plant_in.dict().items() if k in Plant.__table__.columns.keys() and k not in {'planting_date'}}, planting_date=date.today())
    db.add(plant)
    db.commit()
    db.refresh(plant)
    return plant

@plant_router.put("/plants/{id}")
def update_plant(id: int, plant_in: PlantUpdate, db: Session = Depends(get_db)):
    plant = db.query(Plant).filter(Plant.id == id).first()
    if not plant:
        raise HTTPException(status_code=404, detail="Not found")
    for key, value in plant_in.dict(exclude_unset=True).items():
        setattr(plant, key, value)
    db.commit()
    db.refresh(plant)
    return plant

@plant_router.delete("/plants/{id}", status_code=204)
def delete_plant(id: int, db: Session = Depends(get_db)):
    plant = db.query(Plant).filter(Plant.id == id).first()
    if not plant:
        raise HTTPException(status_code=404, detail="Not found")
    db.delete(plant)
    db.commit()