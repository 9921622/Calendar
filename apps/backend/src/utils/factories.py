import factory
from factory.alchemy import SQLAlchemyModelFactory
from faker import Faker

from sqlalchemy import types
from random import randint, uniform, getrandbits
from datetime import timedelta, time
import decimal
import pickle

from conf import db


fake = Faker()


class ObjectFactory:  # this is actually an object factory factory 🤓
    """Generic factory for `factory_boy`.
    given a Model returns a factory that turns db.column into randomly generated data
    """

    TYPE_MAP = {
        # Children Types
        # ...
        # Parent Types from https://docs.sqlalchemy.org/en/13/core/type_basics.html
        # these type conversions were made by ChatGPT
        # ---- Integer types ----
        types.Integer: lambda col: randint(1, 10_000),
        types.SmallInteger: lambda col: randint(1, 1_000),
        types.BigInteger: lambda col: randint(1, 1_000_000),
        # ---- Boolean ----
        types.Boolean: lambda col: fake.boolean(),
        # ---- Date & Time ----
        types.Date: lambda col: fake.date_object(),
        types.DateTime: lambda col: fake.date_time(),
        types.Time: lambda col: fake.time_object(),
        # ---- Interval (timedelta) ----
        types.Interval: lambda col: timedelta(seconds=randint(0, 86_400)),
        # ---- Floating / Numeric ----
        types.Float: lambda col: uniform(0, 1000),
        types.Numeric: lambda col: decimal.Decimal(str(uniform(0, 1000))),
        # ---- String types ----
        types.String: lambda col: fake.text(max_nb_chars=col.type.length or 50),
        types.Unicode: lambda col: fake.text(max_nb_chars=col.type.length or 50),
        types.Text: lambda col: fake.text(),
        types.UnicodeText: lambda col: fake.text(),
        # ---- Enum ----
        types.Enum: lambda col: fake.random_element(col.type.enums),
        # ---- Binary ----
        types.LargeBinary: lambda col: bytes(getrandbits(8) for _ in range(16)),
        # ---- JSON / Pickle ----
        types.JSON: lambda col: {"key": fake.word()},
        types.PickleType: lambda col: pickle.dumps({"value": fake.word()}),
        # ---- MatchType (rare, mostly for full-text search) ----
        types.MatchType: lambda col: fake.word(),
        # ---- SchemaType (DDL-only; skip safely) ----
        types.SchemaType: lambda col: None,
    }

    @staticmethod
    def create_factory(model_cls: db.Model, db_session) -> SQLAlchemyModelFactory:
        """
        https://factoryboy.readthedocs.io/en/stable/orms.html#factory.alchemy.SQLAlchemyModelFactory
        "To work, this class needs an SQLAlchemy session object affected to the Meta.sqlalchemy_session attribute."

        build will not autofill defaults and such...


        Example of a explicit factory class:

        class UserFactory(factory.alchemy.SQLAlchemyModelFactory):
            class Meta:
                model = User
                sqlalchemy_session_factory = lambda: common.Session()

            username = 'john'
        """
        attrs = {}

        # build Meta class
        class Meta:
            model = model_cls
            sqlalchemy_session = db_session
            sqlalchemy_session_persistence = 'flush'
            abstract = False  # so it works when dynamically made

        attrs['Meta'] = Meta

        # build required attrs
        for column in model_cls.__table__.columns:
            # cant make foreign key so skip
            if column.primary_key or column.foreign_keys:
                continue

            # sqlalchemy can fill it so skip
            if column.nullable and not column.default:
                # setattr(DynamicFactory, column.name, None)
                continue

            # set default
            if column.default is not None and column.default.arg is not None:
                default = column.default.arg
                if callable(default):
                    attrs[column.name] = factory.LazyFunction(default)
                else:
                    attrs[column.name] = default
                continue

            # set non nullables
            generator = next(
                (gen for t, gen in ObjectFactory.TYPE_MAP.items() if isinstance(column.type, t)),
                None,
            )
            if generator:
                attrs[column.name] = factory.LazyFunction(lambda col=column, gen=generator: gen(col))
                continue

        # changes done by getattr done keep when doing an explicit class, so make dynamically
        object_factory = type(
            f'{model_cls.__name__}Factory',
            (SQLAlchemyModelFactory,),
            attrs,
        )
        return object_factory
