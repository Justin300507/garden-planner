from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.plots import Plot
from app.schemas.plot import PlotCreate, PlotUpdate, PlotResponse

plot_router = APIRouter()

@plot_router.get("/plots")
def get_plots(search: str = Query(""), limit: int = Query(50, ge=1, le=500), offset: int = Query(0, ge=0), db: Session = Depends(get_db)):
    query = db.query(Plot)
    if search:
        query = query.filter(Plot.location.ilike(f"%{search}%"))
    total = query.count()
    items = query.offset(offset).limit(limit).all()
    return {"total": total, "items": items}

@plot_router.get("/plots/{id}")
def get_plot(id: int, db: Session = Depends(get_db)):
    plot = db.query(Plot).filter(Plot.id == id).first()
    if not plot:
        raise HTTPException(status_code=404, detail="Not found")
    return plot

@plot_router.post("/plots", response_model=PlotResponse, status_code=201)
def create_plot(plot_in: PlotCreate, db: Session = Depends(get_db)):
    plot = Plot(**{k: v for k, v in plot_in.dict().items() if k in Plot.__table__.columns.keys()})
    db.add(plot)
    db.commit()
    db.refresh(plot)
    return plot

@plot_router.put("/plots/{id}", response_model=PlotResponse)
def update_plot(id: int, plot_in: PlotUpdate, db: Session = Depends(get_db)):
    plot = db.query(Plot).filter(Plot.id == id).first()
    if not plot:
        raise HTTPException(status_code=404, detail="Not found")
    for key, value in plot_in.dict(exclude_unset=True).items():
        setattr(plot, key, value)
    db.commit()
    db.refresh(plot)
    return plot

@plot_router.delete("/plots/{id}", status_code=204)
def delete_plot(id: int, db: Session = Depends(get_db)):
    plot = db.query(Plot).filter(Plot.id == id).first()
    if not plot:
        raise HTTPException(status_code=404, detail="Not found")
    db.delete(plot)
    db.commit()