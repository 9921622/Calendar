"""
this is to hold all the data to serialize models
"""

from marshmallow_sqlalchemy import auto_field

from conf import ma, db
from models import PlaylistModel, YoutubeVideoModel


# class PlaylistSchema(ma.SQLAlchemyAutoSchema):
#     class Meta:
#         sqla_session = db.session
#         model = PlaylistModel
#         include_fk = True
#         load_instance = True

#     pk = auto_field(dump_only=True)


# class YoutubeVideoSchema(ma.SQLAlchemyAutoSchema):
#     class Meta:
#         sqla_session = db.session
#         model = YoutubeVideoModel
#         include_fk = True
#         load_instance = True
