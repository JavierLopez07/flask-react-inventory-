from flask import request, jsonify
from functools import wraps

def requiere_rol(rol_requerido):
    def decorador(f):
        @wraps(f)
        def wrapper(*args, **kwargs):
            usuario_rol = request.headers.get("X-Rol")
            if usuario_rol != rol_requerido:
                return jsonify({"error": "Acceso denegado"}), 403
            return f(*args, **kwargs)
        return wrapper
    return decorador
