import builtins
from sqlalchemy import Column, Integer, String, Date, ForeignKey
from app.database import Base

class Plant(Base):
    __tablename__ = 'plants'
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, nullable=False)
    name = Column(String, nullable=False)
    planting_date = Column(Date, nullable=False)
    plot_id = Column(Integer, ForeignKey('plots.id'), nullable=False)

    @builtins.property
    def plot(self):
        from sqlalchemy import inspect as _sa_inspect
        _sess = _sa_inspect(self).session
        if _sess is None or self.plot_id is None:
            return None
        from app.models.plots import Plot
        return _sess.query(Plot).get(self.plot_id)
