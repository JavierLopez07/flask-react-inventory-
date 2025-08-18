from flask import Flask, request, jsonify
from flask_cors import CORS
from sqlalchemy import (
    create_engine,
    Column,
    Integer,
    String,
    Text,
    TIMESTAMP,
    text,
    CheckConstraint,
)
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime

DATABASE_URL = "postgresql+psycopg2://postgres:rodrigo2003@localhost:5432/my_system"

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()


class Pieza(Base):
    __tablename__ = "piezas_fuera_linea"
    id = Column(Integer, primary_key=True)
    serial_no = Column(String(100), nullable=False)
    motivo = Column(Text, nullable=False)
    fecha = Column(TIMESTAMP(timezone=True), server_default=text("NOW()"))
    responsable = Column(Text, nullable=False)
    linea_estacion = Column(Text, nullable=False)
    __table_args__ = (
        CheckConstraint(
            "motivo IN ('Pieza rota','Falla de maquina','Paro planeado','Otros')",
            name="motivo_check",
        ),
    )

    def to_dict(self):
        return {
            "id": self.id,
            "serial_no": self.serial_no,
            "motivo": self.motivo,
            "fecha": self.fecha.strftime("%m-%d-%y %H:%M:%S"),
            "responsable": self.responsable,
            "linea_estacion": self.linea_estacion,
        }


# Obtener todas las piezas
@app.route("/api/piezas", methods=["GET"])
def listar():
    with SessionLocal() as db:
        piezas = db.query(Pieza).order_by(Pieza.fecha.desc()).all()
        return jsonify([p.to_dict() for p in piezas])


# Crear una nueva pieza
@app.route("/api/piezas", methods=["POST"])
def crear():
    data = request.json
    with SessionLocal() as db:
        pieza = Pieza(
            serial_no=data["serial_no"],
            motivo=data["motivo"],
            responsable=data["responsable"],
            linea_estacion=data["linea_estacion"],
        )
        db.add(pieza)
        db.commit()
        db.refresh(pieza)
        return jsonify(pieza.to_dict()), 201


# Obtener una pieza por ID
@app.route("/api/piezas/<int:id>", methods=["GET"])
def obtener(id):
    with SessionLocal() as db:
        pieza = db.query(Pieza).get(id)
        if not pieza:
            return jsonify({"error": "Pieza no encontrada"}), 404
        return jsonify(pieza.to_dict()), 200


# Actualizar una pieza existente
@app.route("/api/piezas/<int:id>", methods=["PUT"])
def actualizar(id):
    data = request.json
    with SessionLocal() as db:
        pieza = db.query(Pieza).get(id)
        if not pieza:
            return jsonify({"error": "Pieza no encontrada"}), 404
        pieza.serial_no = data["serial_no"]
        pieza.motivo = data["motivo"]
        pieza.responsable = data["responsable"]
        pieza.linea_estacion = data["linea_estacion"]
        db.commit()
        return jsonify(pieza.to_dict()), 200


# Eliminar una pieza
@app.route("/api/piezas/<int:id>", methods=["DELETE"])
def eliminar(id):
    with SessionLocal() as db:
        pieza = db.query(Pieza).get(id)
        if not pieza:
            return jsonify({"error": "Pieza no encontrada"}), 404
        db.delete(pieza)
        db.commit()
        return jsonify({"mensaje": "Pieza eliminada"}), 200


if __name__ == "__main__":
    Base.metadata.create_all(engine)
    app.run(port=5000, debug=True)
