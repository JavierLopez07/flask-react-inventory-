from datetime import datetime
from models import db


class Pieza(db.Model):
    __tablename__ = "piezas_fuera_linea"

    id = db.Column(db.Integer, primary_key=True)
    serial_no = db.Column(db.String(100), nullable=False)
    motivo = db.Column(db.String(200), nullable=False)
    fecha = db.Column(db.DateTime, default=datetime.utcnow)
    responsable = db.Column(db.String(100), nullable=False)
    linea_estacion = db.Column(db.String(50), nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "serial_no": self.serial_no,
            "motivo": self.motivo,
            "fecha": self.fecha.isoformat(),
            "responsable": self.responsable,
            "linea_estacion": self.linea_estacion,
        }
