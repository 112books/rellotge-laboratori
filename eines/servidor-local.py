#!/usr/bin/env python3
"""Servidor local del Rellotge de laboratori.

Serveix l'aplicacio a http://localhost:8080 per provar-la abans de
publicar res, i tambe carrega el service worker (cal http://, no file://).

Us:
    python3 eines/servidor-local.py            # nomes aquest ordinador
    python3 eines/servidor-local.py --xarxa    # tambe tauletes i mobils de la xarxa local
    python3 eines/servidor-local.py --port 9000
"""

import argparse
import os
import socket
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ARREL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Gestor(SimpleHTTPRequestHandler):
    """Serveix fitxers de l'arrel del projecte sense memoria cau."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ARREL, **kwargs)

    def end_headers(self):
        # evita que el navegador es quedi amb una versio vella durant el desenvolupament
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def log_message(self, format, *args):
        sys.stderr.write("  %s\n" % (format % args))


def ip_local():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("192.168.0.1", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except OSError:
        return "127.0.0.1"


def main():
    analitzador = argparse.ArgumentParser(description="Servidor local del Rellotge de laboratori")
    analitzador.add_argument("--port", type=int, default=8080, help="port (per defecte 8080)")
    analitzador.add_argument("--xarxa", action="store_true",
                             help="escolta a tota la xarxa local (per obrir-ho des de l'iPad o l'iPhone)")
    opcions = analitzador.parse_args()

    host = "0.0.0.0" if opcions.xarxa else "127.0.0.1"
    servidor = ThreadingHTTPServer((host, opcions.port), Gestor)

    print("")
    print("  Rellotge de laboratori - servidor local")
    print("  ---------------------------------------")
    print("  Ordinador:  http://localhost:%d/" % opcions.port)
    if opcions.xarxa:
        print("  Xarxa local: http://%s:%d/" % (ip_local(), opcions.port))
        print("  (obre aquesta adreca des de l'iPad o l'iPhone, a la mateixa wifi)")
    else:
        print("  Per obrir-ho des d'un mobil: afegeix --xarxa")
    print("")
    print("  Per aturar-lo: Ctrl+C")
    print("")
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print("\n  Servidor aturat.")
        servidor.server_close()


if __name__ == "__main__":
    main()
