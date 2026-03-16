import sqlalchemy
from sqlalchemy import event
from sqlalchemy.orm import scoped_session, sessionmaker

from settings import load_settings
from app import create_app
from utils import mixin
from utils.factories import ObjectFactory
from conf import db as _db


class BaseUnitTestCase:
    """ """

    @classmethod
    def setup_class(cls):
        # load settings from .env
        load_settings()

        cls.app = create_app(
            {
                "TESTING": True,
                "SQLALCHEMY_DATABASE_URI": "sqlite://",
                "SQLALCHEMY_TRACK_MODIFICATIONS": False,
            }
        )

        cls.app_context = cls.app.app_context()
        cls.app_context.push()

        # hard reset database
        _db.drop_all()
        _db.create_all()

        cls.db = _db
        cls.session = _db.session
        cls.client = cls.app.test_client()

    @classmethod
    def teardown_class(cls):
        cls.session.remove()
        _db.drop_all()
        cls.app_context.pop()

    def setup_method(self, method):
        _db.drop_all()
        _db.create_all()

        self.request_context = self.app.test_request_context()
        self.request_context.push()

    def teardown_method(self, method):
        self.session.remove()
        self.request_context.pop()


class TestCase(BaseUnitTestCase, mixin.TestAssertMixin):
    """
    All tests use this.
    Override `setup` class method to have persist class-wide objects
    """

    @classmethod
    def setup_class(cls):
        super().setup_class()
        cls.define_fixtures()

    def setup_method(self, method):
        super().setup_method(method)
        self.seed()

    @classmethod
    def define_fixtures(cls):
        """Define factories / reusable fixtures"""
        raise Exception("Define me.")

    def seed(self):
        """Insert baseline data for each test"""
        raise Exception("Define me.")

    @classmethod
    def create_factory(cls, model_cls):
        """wrapper for ObjectFactory.create_factory. automatically puts in the test session"""
        return ObjectFactory.create_factory(model_cls, cls.session)
