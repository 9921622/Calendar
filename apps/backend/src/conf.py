from contextlib import contextmanager
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.orm import DeclarativeBase
from flask_marshmallow import Marshmallow


class Base(DeclarativeBase):
    pass


db = SQLAlchemy(model_class=Base)

# "Flask-SQLAlchemy must be initialized before Flask-Marshmallow." -flask-marshmallow.readthedocs.io
ma = Marshmallow()
