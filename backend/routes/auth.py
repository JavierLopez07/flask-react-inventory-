from flask import Blueprint, request, jsonify
from models.usuario import Usuario
from models import db
from werkzeug.security import generate_password_hash, check_password_hash

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/test-db", methods=["GET"])
def test_db():
    from models.pieza import Pieza
    piezas = Pieza.query.limit(1).all()
    return jsonify({
        "ok": True,
        "piezas": [p.serial_no for p in piezas]
    })


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.json
    username = data.get("username")
    password = data.get("password")
    rol = data.get("rol", "editor")  # por defecto "editor"

    if not username or not password:
        return jsonify({"error": "Faltan datos"}), 400

    if Usuario.query.filter_by(username=username).first():
        return jsonify({"error": "El usuario ya existe"}), 409

    hashed = generate_password_hash(password)
    nuevo = Usuario(username=username, password_hash=hashed, rol=rol)
    db.session.add(nuevo)
    db.session.commit()

    return jsonify({
        "mensaje": f"Usuario '{username}' registrado como {rol}"
    }), 201



@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json
    usuario = Usuario.query.filter_by(username=data["username"]).first()
    if usuario and check_password_hash(usuario.password_hash, data["password"]):
        return jsonify({
            "mensaje": "Login exitoso",
            "username": usuario.username,
            "rol": usuario.rol
        })
    return jsonify({"error": "Credenciales inválidas"}), 401
