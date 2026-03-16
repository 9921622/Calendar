# from flask import url_for

# from backend.utils.testcase import TestCase
# from backend.utils.mixin import TestViewMixin
# from backend.utils.factories import ObjectFactory

# from backend.models import EventModel, CalendarModel

# from backend.models import PlaylistModel, YoutubeVideoModel, ServerModel
# from backend.schemas import PlaylistSchema


# class TestTestView(TestCase, TestViewMixin):
#     """test for 'backend.test'"""

#     @classmethod
#     def define_fixtures(cls):
#         pass

#     def seed(self):
#         pass

#     def test_status_codes__anonymous(self):
#         self.assert200('backend.test')


# class TestPlaylistSessionAPI(TestCase, TestViewMixin):
#     """test for 'backend.playlist_api' api route"""

#     @classmethod
#     def define_fixtures(cls):
#         # init model factories
#         cls.server_factory = cls.create_factory(ServerModel)
#         cls.video_factory = cls.create_factory(YoutubeVideoModel)
#         cls.playlist_factory = cls.create_factory(PlaylistModel)

#         # init json serializers
#         cls.playlist_schema = PlaylistSchema()

#     def seed(self):
#         self.server = self.server_factory.create()
#         self.video = self.video_factory.create()
#         self.playlist = self.playlist_factory.create(
#             server=self.server,
#             playlist=[self.video],
#         )

#         self.db.commit()

#     def test_status_codes__anonymous(self):
#         # get
#         response = self.client.get(url_for('backend.playlist_api', pk=self.server.pk))
#         self.assert_equals(response.status_code, 200)

#         # post
#         playlist = self.playlist_factory.build(server=self.server)
#         json = self.playlist_schema.dump(playlist)
#         response = self.client.post(url_for('backend.playlist_api', pk=self.server.pk), json=json)
#         self.assert_equals(response.status_code, 201)
#         self.assert_equals(PlaylistModel.query.count(), 2)

    