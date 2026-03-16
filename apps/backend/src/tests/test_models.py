from utils.testcase import TestCase
from models import EventModel, CalendarModel



class TestCalendarModel(TestCase):
    """tests for CalendarModel"""

    @classmethod
    def define_fixtures(cls):
        cls.factory = cls.create_factory(CalendarModel)

    def seed(self):
        pass

    def test_model_create(self):
        obj = self.factory.create()
        self.assert_is_instance(obj, CalendarModel)
        self.assert_equals(CalendarModel.query.count(), 1)

class TestEventModel(TestCase):
    """tests for EventModel"""

    @classmethod
    def define_fixtures(cls):
        cls.calendar_factory = cls.create_factory(CalendarModel)
        cls.event_factory = cls.create_factory(EventModel)

    def seed(self):
        self.calendar = self.calendar_factory.create()

    def test_model_create(self):
        obj = self.event_factory.create(calendar=self.calendar)
        self.assert_is_instance(obj, EventModel)
        self.assert_equals(EventModel.query.count(), 1)



# class TestPlaylistModel(TestCase):
#     """tests for PlaylistModel"""

#     @classmethod
#     def define_fixtures(cls):
#         cls.factory = cls.create_factory(PlaylistModel)

#     def seed(self):
#         pass

#     def test_model_create(self):
#         obj = self.factory.create()
#         self.assert_is_instance(obj, PlaylistModel)
#         self.assert_equals(PlaylistModel.query.count(), 1)


# class TestYoutubeVideoModel(TestCase):
#     """tests for YoutubeVideoModel"""

#     @classmethod
#     def define_fixtures(cls):
#         cls.factory = cls.create_factory(YoutubeVideoModel)

#     def seed(self):
#         pass

#     def test_model_create(self):
#         obj = self.factory.create()
#         self.assert_is_instance(obj, YoutubeVideoModel)
#         self.assert_equals(YoutubeVideoModel.query.count(), 1)


# class TestServerModel(TestCase):
#     """tests for ServerModel"""

#     @classmethod
#     def define_fixtures(cls):
#         cls.factory = cls.create_factory(ServerModel)

#     def seed(self):
#         pass

#     def test_model_create(self):
#         obj = self.factory.create()
#         self.assert_is_instance(obj, ServerModel)
#         self.assert_equals(ServerModel.query.count(), 1)


# class TestServerConfigModel(TestCase):
#     """tests for ServerConfigModel"""

#     @classmethod
#     def define_fixtures(cls):
#         cls.server_factory = cls.create_factory(ServerModel)
#         cls.config_factory = cls.create_factory(ServerConfigModel)

#     def seed(self):
#         pass

#     def test_model_create(self):
#         server = self.server_factory.create()
#         config = self.config_factory.create(server=server)

#         self.assert_is_instance(config, ServerConfigModel)
#         self.assert_equals(ServerConfigModel.query.count(), 1)
#         self.assert_equals(server.pk, config.server_pk)
