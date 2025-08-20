from flask import Blueprint, request, jsonify
from models.pieza import Pieza
from models import db
from datetime import datetime
from dateutil import parser


piezas_bp = Blueprint("piezas", __name__)


@piezas_bp.route("", methods=["GET"])
def listar_piezas():
    piezas = Pieza.query.all()
    return jsonify([p.to_dict() for p in piezas])


@piezas_bp.route("", methods=["POST"])
def crear_pieza():
    data = request.get_json()
    try:
        nueva = Pieza(
            serial_no=data["serial_no"],
            motivo=data["motivo"],
            responsable=data["responsable"],
            linea_estacion=data["linea_estacion"],
            fecha=(
                parser.isoparse(data["fecha"]) if "fecha" in data else datetime.utcnow()
            ),
        )
        db.session.add(nueva)
        db.session.commit()
        return jsonify(nueva.to_dict()), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@piezas_bp.route("/<int:id>", methods=["GET"])
def obtener_pieza(id):
    pieza = Pieza.query.get_or_404(id)
    return jsonify(pieza.to_dict())


@piezas_bp.route("/<int:id>", methods=["PUT"])
def actualizar_pieza(id):
    pieza = Pieza.query.get_or_404(id)
    data = request.get_json()
    try:
        pieza.serial_no = data["serial_no"]
        pieza.motivo = data["motivo"]
        pieza.responsable = data["responsable"]
        pieza.linea_estacion = data["linea_estacion"]
        pieza.fecha = parser.isoparse(data["fecha"])

        db.session.commit()
        return jsonify(pieza.to_dict())
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@piezas_bp.route("/<int:id>", methods=["DELETE"])
def eliminar_pieza(id):
    pieza = Pieza.query.get_or_404(id)
    db.session.delete(pieza)
    db.session.commit()
    return jsonify({"mensaje": "Pieza eliminada"})
