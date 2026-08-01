from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.routes.seed_routes import seed_router
from app.routes.plot_routes import plot_router
from app.routes.plant_routes import plant_router
from app.routes.stats_routes import stats_router
from app.routes.auth_routes import auth_router
from app.models.plots import *  # noqa: F401
from app.models.plants import *  # noqa: F401
from app.models.user import *  # noqa: F401

app = FastAPI()

# CORS (required for frontend access)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health endpoint (required for deployment health checks)
@app.get("/health")
def health():
    return {"status": "ok"}

# Create the database tables
Base.metadata.create_all(bind=engine)

# Include routers
app.include_router(seed_router)
app.include_router(plot_router)
app.include_router(plant_router)
app.include_router(auth_router)
app.include_router(stats_router)