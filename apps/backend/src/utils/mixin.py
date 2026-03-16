from flask import url_for


class TestAssertMixin:
    """basic asserts should go here"""

    def assert_none(self, a):
        assert a is None

    def assert_not_none(self, a):
        assert a is not None

    def assert_equals(self, a, b):
        assert a == b

    def assert_type(self, a, type_):
        assert type(a) is type_

    def assert_is_instance(self, obj, type_):
        assert isinstance(obj, type_)


class TestViewMixin:
    """basic boilerplate code that most views use should go here."""

    def assert_status_code_url(self, url, status_code):
        assert self.client.get(url).status_code == status_code

    def assert_status_code(self, endpoint, status_code):
        self.assert_status_code_url(url=url_for(endpoint), status_code=status_code)

    def assert200(self, endpoint):
        self.assert_status_code(endpoint, 200)

    def assert403(self, endpoint):
        self.assert_status_code(endpoint, 403)

    def assert404(self, endpoint):
        self.assert_status_code(endpoint, 404)
