import os
from dotenv import load_dotenv

from flask import Flask
from conf import db, ma


def create_app(config=None):
    """https://flask.palletsprojects.com/en/stable/patterns/appfactories/"""
    config = config or {}
    app = Flask(__name__)
    app.config.update(
        {
            'SQLALCHEMY_DATABASE_URI': 'sqlite:///database.db',
            'SQLALCHEMY_TRACK_MODIFICATIONS': False,
            'TEMPLATE_PATH': 'templates',
        }
    )
    app.config.update(config)

    # setup db
    # "Flask-SQLAlchemy must be initialized before Flask-Marshmallow." -flask-marshmallow.readthedocs.io
    db.init_app(app)
    ma.init_app(app)

    # setup views
    # pylint: disable=import-outside-toplevel  # REASON: breaks the app factory
    # from backend.urls import backend_views
    # from home.urls import home_views

    # app.register_blueprint(backend_views)
    # app.register_blueprint(home_views)

    return app


def run_flask(host, port, debug, config=None):
    config = config or {}
    app = create_app(config=config)
    app.run(host=host, port=port, debug=debug)

if __name__ == '__main__':
    load_dotenv()
    host = os.getenv('HOST')
    port = int(os.getenv('PORT'))
    debug = os.getenv('DEBUG') == 'True'

    run_flask(host=host, port=port, debug=debug)
